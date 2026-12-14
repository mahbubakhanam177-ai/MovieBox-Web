"use client";

import { useCallback, useEffect, useState } from "react";
import type { DownloadItem, HistoryEntry } from "./types";
import { DEFAULT_THEME } from "./themes";

const EVT = "moviebox:store";

export const KEYS = {
  favorites: "moviebox.favorites",
  history: "moviebox.history",
  downloads: "moviebox.downloads",
  theme: "moviebox.theme",
};

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new CustomEvent(EVT, { detail: key }));
  } catch {
    /* storage unavailable */
  }
}

/** Subscribe to a persisted store value; loads after mount to avoid SSR mismatch. */
export function useStore<T>(
  key: string,
  fallback: T
): [T, (v: T | ((prev: T) => T)) => void, boolean] {
  const [value, setValue] = useState<T>(fallback);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setValue(read(key, fallback));
    setMounted(true);
    const onLoad = () => setValue(read(key, fallback));
    const onEvt = (e: Event) => {
      const k = (e as CustomEvent).detail;
      if (!k || k === key) setValue(read(key, fallback));
    };
    window.addEventListener(EVT, onEvt);
    window.addEventListener("moviebox:sync-request", onLoad);
    return () => {
      window.removeEventListener(EVT, onEvt);
      window.removeEventListener("moviebox:sync-request", onLoad);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const set = useCallback(
    (v: T | ((prev: T) => T)) => {
      // Functional form reads the freshest persisted value, so patches that
      // arrive out-of-band (e.g. the async download engine) merge correctly.
      const next =
        typeof v === "function" ? (v as (prev: T) => T)(read(key, fallback)) : v;
      write(key, next);
      setValue(next);
    },
    [key, fallback]
  );

  return [value, set, mounted] as const;
}

/* ---------- favorites ---------- */

export function useFavorites() {
  const [ids, setIds] = useStore<string[]>(KEYS.favorites, []);
  const toggle = useCallback(
    (id: string) => {
      const next = ids.includes(id) ? ids.filter((x) => x !== id) : [id, ...ids];
      setIds(next);
      return next.includes(id);
    },
    [ids, setIds]
  );
  const isFav = useCallback((id: string) => ids.includes(id), [ids]);
  return { ids, toggle, isFav, clear: () => setIds([]) };
}

/* ---------- watch history ---------- */

export function useHistory() {
  const [entries, setEntries] = useStore<HistoryEntry[]>(KEYS.history, []);
  const record = useCallback(
    (id: string, progress: number, episode?: string) => {
      const rest = entries.filter((e) => e.id !== id);
      setEntries([{ id, progress, episode, at: Date.now() }, ...rest].slice(0, 20));
    },
    [entries, setEntries]
  );
  const forget = useCallback(
    (id: string) => setEntries(entries.filter((e) => e.id !== id)),
    [entries, setEntries]
  );
  return { entries, record, forget, clear: () => setEntries([]) };
}

/* ---------- downloads ---------- */

export function useDownloads() {
  const [items, setItems] = useStore<DownloadItem[]>(KEYS.downloads, []);

  const enqueue = useCallback(
    (item: DownloadItem) =>
      setItems((prev) => [item, ...prev.filter((i) => i.key !== item.key)]),
    [setItems]
  );
  const update = useCallback(
    (key: string, patch: Partial<DownloadItem>) =>
      setItems((prev) => prev.map((i) => (i.key === key ? { ...i, ...patch } : i))),
    [setItems]
  );
  const remove = useCallback(
    (key: string) => setItems((prev) => prev.filter((i) => i.key !== key)),
    [setItems]
  );
  const clearDone = useCallback(
    () => setItems((prev) => prev.filter((i) => i.status !== "done")),
    [setItems]
  );
  return { items, enqueue, update, remove, clearDone, setItems };
}

/* ---------- theme ---------- */

export function useTheme() {
  const [theme, setTheme, mounted] = useStore<string>(KEYS.theme, DEFAULT_THEME);
  useEffect(() => {
    if (typeof document !== "undefined" && theme) {
      document.documentElement.dataset.theme = theme;
    }
  }, [theme]);
  return { theme, setTheme, mounted };
}

/* ---------- toasts (transient, not persisted) ---------- */

export function toast(message: string, icon = "✦") {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("moviebox:toast", { detail: { message, icon } }));
  }
}
