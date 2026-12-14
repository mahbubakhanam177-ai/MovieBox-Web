"use client";

import { artBackground, artSpec } from "@/lib/art";

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E\")";

export function GenerativePoster({
  seed,
  title,
  meta,
  wide = false,
  className = "",
}: {
  seed: string;
  title: string;
  meta?: string;
  wide?: boolean;
  className?: string;
}) {
  const spec = artSpec(seed + (wide ? ":bd" : ":ps"));
  return (
    <div className={`poster-art ${wide ? "poster-wide" : ""} ${className}`}>
      <div className="poster-bg" style={{ background: artBackground(spec, true) }} />
      <div className="poster-orb" style={{ background: artBackground(spec) }} />
      <div className="poster-grain" style={{ backgroundImage: GRAIN }} />
      <div className="poster-vignette" />
      <div className="poster-text">
        <div className="poster-meta">{meta}</div>
        <div className="poster-title">{title}</div>
      </div>
    </div>
  );
}
