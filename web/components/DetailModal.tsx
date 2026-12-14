"use client";

import { useEffect, useMemo, useState } from "react";
import type { Title } from "@/lib/types";
import { GenerativePoster } from "./GenerativePoster";

export interface PlayerSpec {
  title: Title;
  quality: string;
  subtitle: string;
  episode?: string;
  live?: boolean;
}

function episodeLabel(t: Title, season: number, ep: number): string {
  return `S${String(season).padStart(2, "0")} · E${String(ep).padStart(2, "0")}`;
}

export default function DetailModal({
  title,
  onClose,
  onPlay,
  onDownload,
  isFav,
  onToggleFav,
}: {
  title: Title;
  onClose: () => void;
  onPlay: (t: Title, quality: string, subtitle: string, episode?: string) => void;
  onDownload: (t: Title, quality: string, episode?: string) => void;
  isFav: boolean;
  onToggleFav: (id: string) => void;
}) {
  const [quality, setQuality] = useState(title.quality.includes("1080p") ? "1080p" : title.quality[0]);
  const [sub, setSub] = useState(title.subs[0]);
  const [season, setSeason] = useState(1);
  const isSeries = typeof title.seasons === "number" && title.seasons > 0 && Array.isArray(title.episodes);
  const eps = useMemo(
    () => (isSeries ? Array.from({ length: title.episodes![season - 1] ?? 0 }, (_, i) => i + 1) : []),
    [isSeries, season, title]
  );
  const [pickedEp, setPickedEp] = useState<number>(1);
  const [pickedEpLabel, setPickedEpLabel] = useState<string | undefined>(undefined);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const kindLabel = title.kind === "tv" ? "TV Series" : title.kind === "drama" ? "Asian Drama" : title.kind === "anime" ? "Anime" : "Movie";

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-label={title.title}>
        <div className="modal-hero">
          <GenerativePoster seed={title.id} title="" wide />
          <div className="modal-hero-fade" />
          <button className="icon-btn modal-close" onClick={onClose} aria-label="Close">
            ✕
          </button>
          <div className="modal-headline">
            <div className="modal-kind">
              <span className="badge badge-kind">{kindLabel}</span>
              {title.country && <span className="badge">{title.country}</span>}
              <span className="badge">★ {title.rating.toFixed(1)}</span>
            </div>
            <h2 className="modal-title">{title.title}</h2>
            <p className="modal-blurb">{title.blurb}</p>
          </div>
        </div>

        <div className="modal-body">
          <div className="modal-meta">
            <span>{title.year}</span>
            <span className="dot">•</span>
            <span>{title.runtime ?? `${title.seasons} season${(title.seasons ?? 1) > 1 ? "s" : ""}`}</span>
            <span className="dot">•</span>
            {title.genres.map((g) => (
              <span key={g} className="chip chip-static">
                {g}
              </span>
            ))}
          </div>

          <div className="picker-row">
            <div className="picker-label">Resolution</div>
            <div className="pill-group">
              {title.quality.map((q) => (
                <button key={q} className={`pill ${q === quality ? "on" : ""}`} onClick={() => setQuality(q)}>
                  {q}
                </button>
              ))}
              <button className="pill" onClick={() => setQuality("Auto")}>
                Auto
              </button>
            </div>
          </div>

          <div className="picker-row">
            <div className="picker-label">Subtitles</div>
            <div className="pill-group">
              {title.subs.map((s) => (
                <button key={s} className={`pill ${s === sub ? "on" : ""}`} onClick={() => setSub(s)}>
                  {s}
                </button>
              ))}
              <button className="pill" onClick={() => setSub("Off")}>
                Off
              </button>
            </div>
          </div>

          {isSeries && (
            <div className="picker-row">
              <div className="picker-label">Episodes</div>
              <div className="season-row">
                <select
                  className="season-select"
                  value={season}
                  onChange={(e) => {
                    const s = Number(e.target.value);
                    setSeason(s);
                    setPickedEp(1);
                    setPickedEpLabel(undefined);
                  }}
                >
                  {Array.from({ length: title.seasons! }, (_, i) => (
                    <option key={i} value={i + 1}>
                      Season {i + 1}
                    </option>
                  ))}
                </select>
                <span className="season-count">{title.episodes![season - 1]} episodes</span>
              </div>
              <div className="ep-grid">
                {eps.slice(0, 24).map((ep) => (
                  <button
                    key={ep}
                    className={`ep-chip ${pickedEp === ep && pickedEpLabel ? "on" : ""}`}
                    onClick={() => {
                      setPickedEp(ep);
                      setPickedEpLabel(episodeLabel(title, season, ep));
                    }}
                  >
                    {ep}
                  </button>
                ))}
              </div>
              {pickedEpLabel && <div className="ep-hint">Selected: {pickedEpLabel}</div>}
            </div>
          )}

          <div className="modal-actions">
            <button
              className="btn btn-primary"
              onClick={() =>
                onPlay(title, quality, sub, isSeries && pickedEpLabel ? pickedEpLabel : undefined)
              }
            >
              ▶ Play in preview player
            </button>
            <button
              className="btn btn-ghost"
              onClick={() => onDownload(title, quality, isSeries && pickedEpLabel ? pickedEpLabel : undefined)}
            >
              ⇩ Download
            </button>
            <button className={`btn btn-ghost ${isFav ? "fav-on" : ""}`} onClick={() => onToggleFav(title.id)}>
              {isFav ? "♥ In My List" : "♡ Add to My List"}
            </button>
          </div>

          <p className="modal-note">
            Demo player — this UI edition streams nothing itself and hosts no media. Wire it to your own provider
            endpoints, exactly like the TUI does.
          </p>
        </div>
      </div>
    </div>
  );
}

/** Simulated full-screen player with ticking progress bar. */
export function Player({ spec, onClose, onProgress }: { spec: PlayerSpec; onClose: () => void; onProgress: (id: string, p: number, ep?: string) => void }) {
  const [playing, setPlaying] = useState(true);
  const [pos, setPos] = useState(spec.live ? 0.82 : 0.02);
  const total = spec.live ? 0 : 7200; // 2h in seconds (demo)
  const label = spec.live ? "LIVE" : fmt(pos * total);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!playing || spec.live) return;
    const t = setInterval(() => {
      setPos((p) => {
        const next = p + 12 / total;
        if (next >= 1) {
          clearInterval(t);
          setPlaying(false);
          return 1;
        }
        return next;
      });
    }, 500);
    return () => clearInterval(t);
  }, [playing, spec.live, total]);

  const close = () => {
    if (!spec.live) onProgress(spec.title.id, Math.round(pos * 100), spec.episode);
    onClose();
  };

  const seek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (spec.live) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setPos(Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width)));
  };

  return (
    <div className="overlay overlay-dark" onClick={close}>
      <div className="player" onClick={(e) => e.stopPropagation()}>
        <div className="player-screen">
          <GenerativePoster seed={spec.title.id} title="" wide />
          <div className="player-dim" />
          <div className="player-top">
            <span className={`badge badge-kind ${spec.live ? "live-badge" : ""}`}>{spec.live ? "● LIVE" : "PREVIEW"}</span>
            <span className="player-title">{spec.title.title}</span>
            <span className="player-quality">{spec.quality}</span>
          </div>
          {spec.subtitle !== "Off" && playing && (
            <div className="player-caption">
              Subtitles: {spec.subtitle} {spec.episode ? `· ${spec.episode}` : ""}
            </div>
          )}
          <button
            className={`player-big ${playing ? "playing" : ""}`}
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "Pause" : "Play"}
          >
            {playing ? "❚❚" : "▶"}
          </button>
        </div>
        <div className="player-bar">
          <button className="icon-btn" onClick={() => setPlaying((p) => !p)}>
            {playing ? "❚❚" : "▶"}
          </button>
          <span className="player-time">{spec.live ? "● live" : label}</span>
          <div className={`player-track ${spec.live ? "disabled" : ""}`} onClick={seek}>
            <div className="player-track-fill" style={{ width: `${pos * 100}%` }} />
            <div className="player-knob" style={{ left: `${pos * 100}%` }} />
          </div>
          <span className="player-time">{spec.live ? spec.title.title : fmt(total)}</span>
          <span className="player-sub">{spec.subtitle !== "Off" ? `CC ${spec.subtitle}` : "CC off"}</span>
          <button className="icon-btn" onClick={close} aria-label="Close player">
            ✕
          </button>
        </div>
      </div>
    </div>
  );
}

function fmt(sec: number): string {
  const s = Math.floor(sec);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  return `${h > 0 ? `${h}:${String(m).padStart(2, "0")}` : m}:${String(r).padStart(2, "0")}`;
}
