"use client";

import { useRef } from "react";
import type { Title } from "@/lib/types";
import { GenerativePoster } from "./GenerativePoster";

/** 3D tilt poster card used across rails and the catalog grid. */
export default function PosterCard({
  title,
  onOpen,
  isFav,
  onToggleFav,
  progress,
  episode,
}: {
  title: Title;
  onOpen: (t: Title) => void;
  isFav?: boolean;
  onToggleFav?: (id: string) => void;
  progress?: number;
  episode?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const glare = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    el.style.setProperty("--ry", `${(px - 0.5) * 16}deg`);
    el.style.setProperty("--rx", `${(0.5 - py) * 12}deg`);
    el.style.setProperty("--gx", `${px * 100}%`);
    el.style.setProperty("--gy", `${py * 100}%`);
    el.classList.add("tilting");
    if (glare.current) glare.current.style.opacity = "1";
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--rx", "0deg");
    el.classList.remove("tilting");
    if (glare.current) glare.current.style.opacity = "0";
  };

  const kindLabel = title.kind === "tv" ? "TV" : title.kind === "drama" ? "Drama" : title.kind.toUpperCase();

  return (
    <div className="tilt-wrap">
      <div
        ref={ref}
        className="poster-card"
        onClick={() => onOpen(title)}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") onOpen(title);
        }}
      >
        <div className="poster-card-inner">
          <GenerativePoster seed={title.id} title={title.title} meta={`${title.year} · ${kindLabel}`} />
          <div ref={glare} className="poster-glare" />
          <span className="badge badge-rating">★ {title.rating.toFixed(1)}</span>
          <button
            className={`fav-btn ${isFav ? "active" : ""}`}
            aria-label={isFav ? "Remove from My List" : "Add to My List"}
            onClick={(e) => {
              e.stopPropagation();
              onToggleFav?.(title.id);
            }}
          >
            {isFav ? "♥" : "♡"}
          </button>
          <span className="badge badge-kind">{kindLabel}</span>
          <span className="poster-quality">{title.quality[0]}</span>
          <div className="poster-hover">
            <span className="play-chip">▶ Watch now</span>
          </div>
          {typeof progress === "number" && (
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${Math.min(100, Math.max(3, progress))}%` }} />
            </div>
          )}
        </div>
        <div className="poster-caption">
          <div className="poster-name">{title.title}</div>
          <div className="poster-sub">
            {episode ? episode : `${title.year} · ${title.genres[0]}`}
          </div>
        </div>
      </div>
    </div>
  );
}
