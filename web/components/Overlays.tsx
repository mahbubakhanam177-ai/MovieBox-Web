"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { Title } from "@/lib/types";
import { THEMES } from "@/lib/themes";
import { findTitle, searchTitles } from "@/lib/catalog";
import type { DownloadItem } from "@/lib/types";
import { downloadEngine } from "@/lib/downloader";
import { toast } from "@/lib/store";
import { GenerativePoster } from "./GenerativePoster";

/* ---------------- Downloads drawer (real fetch engine, mirrors the TUI downloader) ---------------- */

export function DownloadsDrawer({
  open,
  onClose,
  items,
  setItems,
  update,
  remove,
  clearDone,
}: {
  open: boolean;
  onClose: () => void;
  items: DownloadItem[];
  setItems: (v: DownloadItem[]) => void;
  update: (key: string, patch: Partial<DownloadItem>) => void;
  remove: (key: string) => void;
  clearDone: () => void;
}) {
  const MAX_WORKERS = downloadEngine.MAX;

  const itemsRef = useRef<DownloadItem[]>(items);
  useEffect(() => {
    itemsRef.current = items;
  }, [items]);

  // Bind the engine; `update` is recreated whenever the items list changes,
  // so the engine always patches the freshest state (a stale closure would wipe the queue).
  useEffect(() => {
    downloadEngine.bind(update);
  }, [update]);

  // Reset anything left mid-flight from a previous session (the engine lives in
  // memory, so orphans resume only on user request) and drop legacy simulated items.
  useEffect(() => {
    const cur = itemsRef.current;
    const stale = cur.some((i) => i.status === "downloading" || i.status === "queued");
    const legacy = cur.some((i) => !i.src && i.status !== "done");
    if (stale || legacy) {
      setItems(
        cur
          .filter((i) => !!i.src || i.status === "done")
          .map((i) =>
            i.status === "downloading" || i.status === "queued" ? { ...i, status: "paused" as const, speedMbps: 0 } : i
          )
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const downloading = items.filter((i) => i.status === "downloading").length;
  const queued = items.filter((i) => i.status === "queued").length;
  const totalPct =
    items.length === 0 ? 0 : Math.round(items.reduce((a, i) => a + i.progress, 0) / items.length);

  const pause = (key: string) => downloadEngine.pause(key);
  const resume = (item: DownloadItem) => downloadEngine.resume(item);
  const cancel = (item: DownloadItem) => {
    downloadEngine.cancel(item.key);
    remove(item.key);
    toast(`${item.label} cancelled`, "✕");
  };

  return (
    <div className={`drawer ${open ? "open" : ""}`}>
      <div className="drawer-head">
        <div>
          <h3>Downloads</h3>
          <p className="drawer-sub">
            {MAX_WORKERS} parallel workers · {downloading} active · {queued} queued · real files
          </p>
        </div>
        <button className="icon-btn" onClick={onClose} aria-label="Close downloads">
          ✕
        </button>
      </div>
      <div className="drawer-summary">
        <div className="progress-track tall">
          <div className="progress-fill" style={{ width: `${totalPct}%` }} />
        </div>
        <span>{items.length === 0 ? "Queue is empty" : `${totalPct}% overall`}</span>
        {items.some((i) => i.status === "done") && (
          <button className="link-btn" onClick={clearDone}>
            Clear finished
          </button>
        )}
      </div>
      <div className="drawer-list">
        {items.length === 0 && (
          <div className="drawer-empty">
            <p>Nothing downloading yet.</p>
            <p className="dim">
              Open any title and press “Download” — the file is fetched for real, with live progress,
              pause and resume. Finished downloads are saved straight to your device.
            </p>
          </div>
        )}
        {items.map((i) => {
          const t = findTitle(i.titleId);
          return (
            <div key={i.key} className="dl-item">
              {t && (
                <div className="dl-thumb">
                  <GenerativePoster seed={t.id} title="" />
                </div>
              )}
              <div className="dl-info">
                <div className="dl-title-row">
                  <span className="dl-name">{t?.title ?? i.titleId}</span>
                  <span className={`dl-status s-${i.status}`}>{i.status}</span>
                </div>
                <div className="dl-meta-row">
                  {i.label} · {i.quality} · {i.sizeMB < 1024 ? `${i.sizeMB.toFixed(0)} MB` : `${(i.sizeMB / 1024).toFixed(1)} GB`}
                  {i.status === "downloading" && ` · ${i.speedMbps.toFixed(1)} MB/s`}
                  {i.status === "done" && i.external && " · saved via browser"}
                  {i.status === "done" && !i.external && " · saved to your device"}
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${i.progress}%` }} />
                </div>
                <div className="dl-foot-row">
                  <span>{i.progress.toFixed(0)}%</span>
                  <div className="dl-actions">
                    {(i.status === "downloading" || i.status === "queued") && (
                      <button className="link-btn" onClick={() => pause(i.key)}>
                        Pause
                      </button>
                    )}
                    {i.status === "paused" && (
                      <button className="link-btn" onClick={() => resume(i)}>
                        Resume
                      </button>
                    )}
                    {i.status !== "done" && (
                      <button className="link-btn danger" onClick={() => cancel(i)}>
                        Cancel
                      </button>
                    )}
                    {i.status === "done" && (
                      <button className="link-btn" onClick={() => remove(i.key)}>
                        Remove
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------- Command palette (slash commands, mirrors the TUI) ---------------- */

export interface Command {
  cmd: string;
  desc: string;
  run: () => void;
}

export function CommandPalette({
  open,
  onClose,
  commands,
  onPickTitle,
}: {
  open: boolean;
  onClose: () => void;
  commands: Command[];
  onPickTitle: (t: Title) => void;
}) {
  const [q, setQ] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const [sel, setSel] = useState(0);

  useEffect(() => {
    if (open) {
      setQ("");
      setSel(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  const slash = q.trim().startsWith("/");
  const cmdMatches = useMemo(() => {
    if (!slash) return commands;
    const s = q.trim().toLowerCase();
    return commands.filter((c) => c.cmd.startsWith(s) || c.desc.toLowerCase().includes(s.slice(1)));
  }, [commands, q, slash]);

  const titleMatches = useMemo(() => {
    if (slash) return [];
    const s = q.trim().toLowerCase();
    if (!s) return [];
    return searchTitles(s).slice(0, 6);
  }, [q, slash]);

  const flat = useMemo(
    () => [
      ...cmdMatches.map((c) => ({ kind: "cmd" as const, value: c })),
      ...titleMatches.map((t) => ({ kind: "title" as const, value: t })),
    ],
    [cmdMatches, titleMatches]
  );

  useEffect(() => {
    if (sel >= flat.length) setSel(0);
  }, [flat, sel]);

  const runAt = (i: number) => {
    const item = flat[i];
    if (!item) return;
    if (item.kind === "cmd") item.value.run();
    else onPickTitle(item.value);
    onClose();
  };

  if (!open) return null;

  return (
    <div className="overlay overlay-top" onClick={onClose}>
      <div className="palette" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Command palette">
        <div className="palette-input-row">
          <span className="palette-glyph">›</span>
          <input
            ref={inputRef}
            className="palette-input"
            placeholder="Type a command ( /help ) or search titles…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") setSel((s) => Math.min(flat.length - 1, s + 1));
              if (e.key === "ArrowUp") setSel((s) => Math.max(0, s - 1));
              if (e.key === "Enter") runAt(sel);
              if (e.key === "Escape") onClose();
            }}
          />
          <span className="kbd">esc</span>
        </div>
        <div className="palette-list">
          {flat.length === 0 && <div className="palette-empty">No matches. Try /help or a title name.</div>}
          {flat.map((item, i) =>
            item.kind === "cmd" ? (
              <button
                key={item.value.cmd}
                className={`palette-item ${i === sel ? "sel" : ""}`}
                onMouseEnter={() => setSel(i)}
                onClick={() => runAt(i)}
              >
                <span className="mono">{item.value.cmd}</span>
                <span className="palette-desc">{item.value.desc}</span>
              </button>
            ) : (
              <button
                key={item.value.id}
                className={`palette-item ${i === sel ? "sel" : ""}`}
                onMouseEnter={() => setSel(i)}
                onClick={() => runAt(i)}
              >
                <span>
                  {item.value.title} <span className="dim">· {item.value.year}</span>
                </span>
                <span className="palette-desc">{item.value.kind.toUpperCase()}</span>
              </button>
            )
          )}
        </div>
        <div className="palette-foot">
          <span className="kbd">↑↓</span> navigate <span className="kbd">↵</span> run <span className="kbd">/</span> commands
        </div>
      </div>
    </div>
  );
}

/* ---------------- Shortcuts help ---------------- */

export function ShortcutsModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null;
  const rows: Array<[string, string]> = [
    ["/ or Ctrl K", "Open the command palette"],
    ["?", "Show this shortcuts panel"],
    ["T", "Open theme picker (10 themes)"],
    ["D", "Toggle downloads drawer"],
    ["← / →", "Rotate the hero coverflow"],
    ["Enter", "Open the centered poster"],
    ["Esc", "Close any overlay"],
    ["j / k", "Scroll down / up (vim-style, like the TUI)"],
  ];
  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal small-modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Keyboard shortcuts">
        <div className="modal-body">
          <h3 className="modal-h3">Keyboard shortcuts</h3>
          <p className="dim">The web edition keeps the TUI&apos;s keyboard-first DNA.</p>
          <div className="shortcut-grid">
            {rows.map(([k, d]) => (
              <div key={k} className="shortcut-row">
                <span className="kbd">{k}</span>
                <span>{d}</span>
              </div>
            ))}
          </div>
          <div className="modal-actions">
            <button className="btn btn-ghost" onClick={onClose}>
              Got it
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Theme picker ---------------- */

export function ThemesModal({
  open,
  onClose,
  theme,
  setTheme,
}: {
  open: boolean;
  onClose: () => void;
  theme: string;
  setTheme: (t: string) => void;
}) {
  if (!open) return null;
  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal small-modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Themes">
        <div className="modal-body">
          <h3 className="modal-h3">Themes</h3>
          <p className="dim">Ten built-in themes, carried over from the terminal edition.</p>
          <div className="theme-grid">
            {THEMES.map((t) => (
              <button
                key={t.id}
                className={`theme-card ${theme === t.id ? "on" : ""}`}
                onClick={() => {
                  setTheme(t.id);
                }}
              >
                <span className="theme-swatch" style={{ background: `linear-gradient(135deg, ${t.swatch[0]}, ${t.swatch[1]})` }} />
                <span>{t.name}</span>
                {theme === t.id && <span className="theme-check">●</span>}
              </button>
            ))}
          </div>
          <div className="modal-actions">
            <button className="btn btn-ghost" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Toasts ---------------- */

interface ToastMsg {
  id: number;
  message: string;
  icon: string;
}

export function Toasts() {
  const [list, setList] = useState<ToastMsg[]>([]);
  useEffect(() => {
    let n = 0;
    const onToast = (e: Event) => {
      const { message, icon } = (e as CustomEvent).detail as { message: string; icon: string };
      const item = { id: ++n, message, icon };
      setList((l) => [...l, item]);
      setTimeout(() => setList((l) => l.filter((x) => x.id !== item.id)), 2800);
    };
    window.addEventListener("moviebox:toast", onToast);
    return () => window.removeEventListener("moviebox:toast", onToast);
  }, []);
  return (
    <div className="toasts">
      {list.map((t) => (
        <div key={t.id} className="toast">
          <span className="toast-icon">{t.icon}</span>
          {t.message}
        </div>
      ))}
    </div>
  );
}
