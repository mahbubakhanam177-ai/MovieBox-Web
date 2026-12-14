"use client";

import { useEffect, useRef, useState } from "react";
import type { Title } from "@/lib/types";
import { GenerativePoster } from "./GenerativePoster";

/** Hero 3D coverflow carousel with auto-rotate, drag and arrow navigation. */
export default function Coverflow({
  titles,
  onOpen,
}: {
  titles: Title[];
  onOpen: (t: Title) => void;
}) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const dragX = useRef<number | null>(null);

  const n = titles.length;
  const go = (i: number) => setActive(((i % n) + n) % n);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setActive((a) => (a + 1) % n), 3600);
    return () => clearInterval(t);
  }, [paused, n]);

  const onPointerDown = (e: React.PointerEvent) => {
    dragX.current = e.clientX;
    setPaused(true);
  };
  const onPointerUp = (e: React.PointerEvent) => {
    if (dragX.current === null) return;
    const dx = e.clientX - dragX.current;
    if (dx > 42) go(active - 1);
    else if (dx < -42) go(active + 1);
    dragX.current = null;
    setTimeout(() => setPaused(false), 1400);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") go(active - 1);
      if (e.key === "ArrowRight") go(active + 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <div className="coverflow-wrap">
      <div
        className="coverflow-scene"
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={(e) => {
          if (dragX.current === null) setPaused(false);
          onPointerUp(e);
        }}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
      >
        <div className="coverflow-ring">
          {titles.map((t, i) => {
            let off = i - active;
            if (off > n / 2) off -= n;
            if (off < -n / 2) off += n;
            const abs = Math.abs(off);
            const visible = abs <= 2;
            return (
              <div
                key={t.id}
                className={`cf-item ${off === 0 ? "is-active" : ""}`}
                style={{
                  transform: `translateX(${off * 50}%) rotateY(${off * -42}deg) translateZ(${-abs * 240}px) scale(${1 - abs * 0.07})`,
                  zIndex: 20 - abs,
                  opacity: visible ? 1 - abs * 0.35 : 0,
                  pointerEvents: off === 0 ? "auto" : "none",
                }}
                onClick={() => (off === 0 ? onOpen(t) : go(i))}
              >
                <GenerativePoster seed={t.id} title={t.title} meta={`${t.year} · ${t.genres[0]}`} />
                <span className="badge badge-rating">★ {t.rating.toFixed(1)}</span>
                {off === 0 && (
                  <div className="cf-info">
                    <span className="cf-title">{t.title}</span>
                    <span className="cf-open">Open details →</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
      <div className="cf-dots">
        {titles.map((t, i) => (
          <button
            key={t.id}
            className={`cf-dot ${i === active ? "on" : ""}`}
            aria-label={`Show ${t.title}`}
            onClick={() => go(i)}
          />
        ))}
      </div>
    </div>
  );
}
