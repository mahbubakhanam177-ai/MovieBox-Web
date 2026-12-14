"use client";

import type { DownloadItem } from "./types";

type PatchFn = (key: string, patch: Partial<DownloadItem>) => void;

interface Task {
  item: DownloadItem;
  filename: string;
  paused: boolean;
  received: number;
  chunks: BlobPart[];
  abort?: AbortController;
  speedEma: number;
  lastT: number;
  lastBytes: number;
}

const MAX_SIZE = 2 * 1024 * 1024 * 1024; // don't buffer files > 2 GB in memory

function mimeOf(src: string): string {
  return src.toLowerCase().includes(".webm") ? "video/webm" : "video/mp4";
}

function extOf(src: string): string {
  const m = src.toLowerCase().match(/\.([a-z0-9]{2,4})(?:\?|$)/);
  return m ? m[1] : "mp4";
}

function safeName(name: string): string {
  return name.replace(/[^\w\s.-]+/g, "").replace(/\s+/g, ".").slice(0, 90);
}

function saveBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

/**
 * Real parallel download engine: fetches the file with streaming progress,
 * supports pause/resume over HTTP Range, and saves the completed blob to disk.
 * If CORS or the network blocks the in-app fetch, the file is handed to the
 * browser's own downloader instead, so the user always gets the media.
 */
class DownloadEngine {
  private tasks = new Map<string, Task>();
  private active = new Set<string>();
  private patch: PatchFn | null = null;
  MAX = 3;

  bind(patch: PatchFn) {
    this.patch = patch;
  }

  has(key: string): boolean {
    return this.tasks.has(key);
  }

  /** Queue a new download (item must carry a real src). */
  start(item: DownloadItem) {
    if (!this.patch || !item.src || this.tasks.has(item.key)) return;
    const filename =
      item.filename ??
      `${safeName(item.titleId)}-${safeName(item.label)} [${item.quality}].${extOf(item.src)}`;
    this.tasks.set(item.key, {
      item,
      filename,
      paused: false,
      received: 0,
      chunks: [],
      speedEma: 0,
      lastT: 0,
      lastBytes: 0,
    });
    this.patch(item.key, { status: "queued", progress: 0, external: false });
    this.pump();
  }

  /** Resume a paused download (re-fetches with a Range header). */
  resume(item: DownloadItem) {
    if (!item.src) return;
    const t = this.tasks.get(item.key);
    if (!t) {
      this.start(item);
      return;
    }
    t.paused = false;
    this.patch?.(item.key, { status: "queued" });
    this.pump();
  }

  pause(key: string) {
    const t = this.tasks.get(key);
    if (t) t.paused = true;
    if (t?.abort) t.abort.abort();
    this.active.delete(key);
    this.patch?.(key, { status: "paused", speedMbps: 0 });
    this.pump();
  }

  cancel(key: string) {
    const t = this.tasks.get(key);
    if (t?.abort) t.abort.abort();
    this.tasks.delete(key);
    this.active.delete(key);
  }

  private pump() {
    if (!this.patch) return;
    for (const [key, t] of this.tasks) {
      if (this.active.size >= this.MAX) break;
      if (this.active.has(key) || t.paused) continue;
      this.active.add(key);
      void this.run(key);
    }
  }

  private async run(key: string) {
    const v = this.patch;
    const t = this.tasks.get(key);
    if (!v || !t || !t.item.src) return;
    const src = t.item.src;
    t.abort = new AbortController();
    try {
      const headers: Record<string, string> = {};
      if (t.received > 0) headers.Range = `bytes=${t.received}-`;
      const res = await fetch(src, { signal: t.abort.signal, headers });
      if (!res.ok && res.status !== 206) throw new Error(`HTTP ${res.status}`);
      if (res.status === 200 && t.received > 0) {
        // server ignored the range request — restart from scratch
        t.received = 0;
        t.chunks = [];
      }
      const total =
        Number(res.headers.get("content-length") || 0) + (res.status === 206 ? t.received : 0);
      if (total > MAX_SIZE) throw new Error("file-too-large");
      if (total > 0) v(key, { sizeMB: Number((total / 1048576).toFixed(1)), bytes: total });
      const reader = res.body?.getReader();
      if (!reader) throw new Error("no-stream-body");
      t.lastT = performance.now();
      t.lastBytes = t.received;
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        if (!value) continue;
        t.chunks.push(value);
        t.received += value.byteLength;
        const now = performance.now();
        const dt = (now - t.lastT) / 1000;
        if (dt >= 0.6) {
          const mbps = (t.received - t.lastBytes) / 1048576 / dt;
          t.speedEma = t.speedEma ? t.speedEma * 0.55 + mbps * 0.45 : mbps;
          t.lastT = now;
          t.lastBytes = t.received;
          const p = total > 0 ? (t.received / total) * 100 : 0;
          v(key, {
            progress: Math.min(99.4, Number(p.toFixed(1))),
            speedMbps: Number(t.speedEma.toFixed(1)),
          });
        }
      }
      const blob = new Blob(t.chunks, { type: mimeOf(src) });
      t.chunks = [];
      saveBlob(blob, t.filename);
      v(key, { progress: 100, speedMbps: 0, status: "done" });
      this.tasks.delete(key);
    } catch (e: unknown) {
      const err = e as { name?: string; message?: string };
      if (err?.name === "AbortError") return; // paused by the user; pause() already patched state
      // CORS / offline / oversized → hand the file to the browser's native downloader
      const a = document.createElement("a");
      a.href = src;
      a.download = t.filename;
      a.target = "_blank";
      a.rel = "noreferrer";
      document.body.appendChild(a);
      a.click();
      a.remove();
      v(key, { progress: 100, speedMbps: 0, status: "done", external: true });
      this.tasks.delete(key);
    } finally {
      this.active.delete(key);
      this.pump();
    }
  }
}

export const downloadEngine = new DownloadEngine();
