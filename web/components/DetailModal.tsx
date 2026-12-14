"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type HlsType from "hls.js";
import type { Title } from "@/lib/types";
import { GenerativePoster } from "./GenerativePoster";

export interface PlayerSpec {
  title: Title;
  quality: string;
  subtitle: string;
  episode?: string;
  live?: boolean;
  /** Resolved media URL (mp4/webm direct file, or m3u8 for HLS). */
  src: string;
  license?: string;
  /** Previously watched percent (0-100) to resume from. */
  resumePct?: number;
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

  const kindLabel = title.kind === "tv" ? "Series" : title.kind === "drama" ? "World Cinema" : title.kind === "anime" ? "Animation" : "Movie";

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
              ▶ Play now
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
            Streams real, openly-licensed media (NASA films, public-domain classics, Blender open movies)
            straight from their CDNs — nothing is faked. Swap the catalog for your own provider endpoints,
            exactly like the TUI does.
          </p>
        </div>
      </div>
    </div>
  );
}

/** Real full-screen player: streams MP4/WebM direct files and HLS (hls.js) live or on demand. */
export function Player({ spec, onClose, onProgress }: { spec: PlayerSpec; onClose: () => void; onProgress: (id: string, p: number, ep?: string) => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const hlsRef = useRef<HlsType | null>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [pos, setPos] = useState(0);
  const [dur, setDur] = useState(0);
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  const [errMsg, setErrMsg] = useState("");
  const seekable = !spec.live && dur > 0 && Number.isFinite(dur);
  const isHls = spec.src.includes(".m3u8");

  const destroyHls = useCallback(() => {
    if (hlsRef.current) {
      hlsRef.current.destroy();
      hlsRef.current = null;
    }
  }, []);

  // Attach the source (HLS via hls.js when the browser lacks native support).
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    let cancelled = false;
    setState("loading");
    setErrMsg("");
    setPos(0);
    setDur(0);
    destroyHls();

    const tryPlay = () => {
      if (cancelled) return;
      v.play()
        .then(() => {
          if (!cancelled) setPlaying(true);
        })
        .catch(() => {
          // Autoplay with sound can be refused; retry muted.
          v.muted = true;
          setMuted(true);
          v.play()
            .then(() => !cancelled && setPlaying(true))
            .catch(() => {
              if (!cancelled) {
                setPlaying(false);
                setState("ready");
              }
            });
        });
    };

    const onCanPlay = () => {
      if (cancelled) return;
      setState("ready");
      tryPlay();
    };
    const onWaiting = () => !cancelled && setState("loading");
    const onPlaying = () => {
      if (cancelled) return;
      setState("ready");
      setPlaying(true);
    };
    const onPause = () => !cancelled && setPlaying(false);
    const onTime = () => !cancelled && setPos(v.currentTime);
    const onMeta = () => {
      if (cancelled) return;
      setDur(v.duration || 0);
      const pct = spec.resumePct ?? 0;
      if (!spec.live && pct > 0 && pct < 95 && Number.isFinite(v.duration)) {
        v.currentTime = (pct / 100) * v.duration;
      }
    };
    const onError = () => {
      if (cancelled) return;
      setState("error");
      setErrMsg("The stream could not be loaded. Check your connection and retry.");
    };

    v.addEventListener("canplay", onCanPlay);
    v.addEventListener("waiting", onWaiting);
    v.addEventListener("playing", onPlaying);
    v.addEventListener("pause", onPause);
    v.addEventListener("timeupdate", onTime);
    v.addEventListener("loadedmetadata", onMeta);
    v.addEventListener("error", onError);

    if (!isHls || v.canPlayType("application/vnd.apple.mpegurl")) {
      v.src = spec.src;
      v.load();
    } else {
      import("hls.js")
        .then(({ default: Hls }) => {
          if (cancelled || !Hls.isSupported()) {
            if (!cancelled && !Hls.isSupported()) {
              setState("error");
              setErrMsg("HLS playback is not supported in this browser.");
            }
            return;
          }
          const hls = new Hls({ maxBufferLength: 30, enableWorker: true });
          hlsRef.current = hls;
          hls.loadSource(spec.src);
          hls.attachMedia(v);
          hls.on(Hls.Events.ERROR, (_e, data) => {
            if (cancelled) return;
            if (data.fatal) {
              if (data.type === Hls.ErrorTypes.MEDIA_ERROR) {
                hls.recoverMediaError();
              } else {
                setState("error");
                setErrMsg(
                  data.type === Hls.ErrorTypes.NETWORK_ERROR
                    ? "The live stream could not be reached. It may be offline right now."
                    : "Playback failed on this stream."
                );
              }
            }
          });
        })
        .catch(() => {
          if (!cancelled) {
            setState("error");
            setErrMsg("Could not initialize the stream engine.");
          }
        });
    }

    return () => {
      cancelled = true;
      destroyHls();
      v.removeEventListener("canplay", onCanPlay);
      v.removeEventListener("waiting", onWaiting);
      v.removeEventListener("playing", onPlaying);
      v.removeEventListener("pause", onPause);
      v.removeEventListener("timeupdate", onTime);
      v.removeEventListener("loadedmetadata", onMeta);
      v.removeEventListener("error", onError);
      v.removeAttribute("src");
      v.load();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [spec.src, spec.live, spec.resumePct]);

  const pctOf = () => (seekable && dur > 0 ? Math.round((pos / dur) * 100) : 0);

  const close = useCallback(() => {
    const pct = pctOf();
    if (!spec.live && pct > 0) {
      onProgress(spec.title.id, pct, spec.episode);
    }
    onClose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [spec, onClose, onProgress, pos, dur]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        return;
      }
      const v = videoRef.current;
      if (!v) return;
      if (e.key === " " || e.key.toLowerCase() === "p") {
        e.preventDefault();
        toggle();
      } else if (e.key === "ArrowLeft" && seekable) {
        v.currentTime = Math.max(0, v.currentTime - 10);
      } else if (e.key === "ArrowRight" && seekable) {
        v.currentTime = Math.min(dur, v.currentTime + 10);
      } else if (e.key.toLowerCase() === "m") {
        v.muted = !v.muted;
        setMuted(v.muted);
      } else if (e.key.toLowerCase() === "f") {
        toggleFullscreen();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [close, seekable, dur]);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {
        v.muted = true;
        setMuted(true);
        v.play().catch(() => undefined);
      });
    } else {
      v.pause();
    }
  };

  const toggleFullscreen = () => {
    const el = stageRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => undefined);
    } else {
      el.requestFullscreen?.().catch(() => undefined);
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (!v.muted) v.play().catch(() => undefined);
  };

  const seek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!seekable) return;
    const v = videoRef.current;
    if (!v) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const frac = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    v.currentTime = frac * dur;
    setPos(frac * dur);
  };

  const label = spec.live ? "● live" : fmt(pos);
  const posPct = seekable ? (pos / dur) * 100 : spec.live ? 100 : 0;

  return (
    <div className="overlay overlay-dark" onClick={close}>
      <div className="player" onClick={(e) => e.stopPropagation()}>
        <div className="player-screen" ref={stageRef}>
          <video
            ref={videoRef}
            className="player-video"
            playsInline
            autoPlay
            preload="auto"
            onClick={toggle}
            onDoubleClick={toggleFullscreen}
          />
          {!spec.live && <GenerativePoster seed={spec.title.id} title="" wide />}
          <div className="player-dim" />
          <div className="player-top">
            <span className={`badge badge-kind ${spec.live ? "live-badge" : ""}`}>
              {spec.live ? "● LIVE" : isHls ? "HLS" : "STREAM"}
            </span>
            <span className="player-title">
              {spec.title.title}
              {spec.episode ? ` · ${spec.episode}` : ""}
            </span>
            <span className="player-quality">{spec.quality}</span>
          </div>
          {state === "loading" && (
            <div className="player-loading">
              <div className="spinner" />
              <span>Buffering…</span>
            </div>
          )}
          {state === "error" && (
            <div className="player-error">
              <p className="player-error-title">Playback unavailable</p>
              <p className="player-error-msg">{errMsg}</p>
              <div className="player-error-actions">
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    const v = videoRef.current;
                    if (!v) return;
                    setState("loading");
                    if (hlsRef.current) {
                      hlsRef.current.destroy();
                      hlsRef.current = null;
                    }
                    v.load();
                  }}
                >
                  ⟳ Retry
                </button>
                <a className="btn btn-ghost" href={spec.src} target="_blank" rel="noreferrer">
                  Open stream ↗
                </a>
              </div>
            </div>
          )}
          {state === "ready" && !playing && (
            <button className="player-big" onClick={toggle} aria-label="Play">
              ▶
            </button>
          )}
        </div>
        <div className="player-bar">
          <button className="icon-btn" onClick={toggle} aria-label={playing ? "Pause" : "Play"}>
            {playing ? "❚❚" : "▶"}
          </button>
          <span className="player-time">{label}</span>
          <div className={`player-track ${seekable ? "" : "disabled"}`} onClick={seek}>
            <div className="player-track-fill" style={{ width: `${posPct}%` }} />
            <div className="player-knob" style={{ left: `${posPct}%` }} />
          </div>
          <span className="player-time">{spec.live ? "stream" : seekable ? fmt(dur) : "—"}</span>
          <span className="player-sub">{spec.subtitle !== "Off" ? `CC ${spec.subtitle}` : "CC off"}</span>
          <button className="icon-btn" onClick={toggleMute} aria-label={muted ? "Unmute" : "Mute"}>
            {muted ? "🔇" : "🔊"}
          </button>
          <button className="icon-btn" onClick={toggleFullscreen} aria-label="Fullscreen">
            ⛶
          </button>
          <button className="icon-btn" onClick={close} aria-label="Close player">
            ✕
          </button>
        </div>
        {spec.license && <div className="player-license">{spec.license}</div>}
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
