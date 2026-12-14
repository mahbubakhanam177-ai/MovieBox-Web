"use client";

import { useRef } from "react";
import type { Channel, Title } from "@/lib/types";
import PosterCard from "./PosterCard";
import { GenerativePoster } from "./GenerativePoster";

/** Horizontal poster rail with arrow controls. */
export function Rail({
  id,
  title,
  subtitle,
  items,
  onOpen,
  isFav,
  onToggleFav,
  progressOf,
}: {
  id?: string;
  title: string;
  subtitle?: string;
  items: Title[];
  onOpen: (t: Title) => void;
  isFav: (id: string) => boolean;
  onToggleFav: (id: string) => void;
  progressOf?: (id: string) => { progress: number; episode?: string } | undefined;
}) {
  const scroller = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) =>
    scroller.current?.scrollBy({ left: dir * 520, behavior: "smooth" });

  if (items.length === 0) return null;

  return (
    <section className="rail" id={id}>
      <div className="rail-head">
        <div>
          <h2 className="rail-title">{title}</h2>
          {subtitle && <p className="rail-sub">{subtitle}</p>}
        </div>
        <div className="rail-arrows">
          <button className="icon-btn" onClick={() => scroll(-1)} aria-label="Scroll left">
            ←
          </button>
          <button className="icon-btn" onClick={() => scroll(1)} aria-label="Scroll right">
            →
          </button>
        </div>
      </div>
      <div className="rail-scroller" ref={scroller}>
        {items.map((t) => {
          const p = progressOf?.(t.id);
          return (
            <PosterCard
              key={t.id}
              title={t}
              onOpen={onOpen}
              isFav={isFav(t.id)}
              onToggleFav={onToggleFav}
              progress={p?.progress}
              episode={p?.episode}
            />
          );
        })}
      </div>
    </section>
  );
}

/** Live TV channel grid. */
export function LiveTV({ channels, onWatch }: { channels: Channel[]; onWatch: (c: Channel) => void }) {
  return (
    <section className="livetv" id="livetv">
      <div className="rail-head">
        <div>
          <h2 className="rail-title">Live TV &amp; IPTV</h2>
          <p className="rail-sub">A real HLS channel wall — Unified Live Stage is a true 24/7 broadcast, the rest are public test streams on rotation. Viewer counts are simulated.</p>
        </div>
      </div>
      <div className="channel-grid">
        {channels.map((c) => (
          <button key={c.id} className="channel-card tilt-wrap" onClick={() => onWatch(c)}>
            <div className="channel-inner">
              <GenerativePoster seed={c.id} title={c.name} meta={c.category} wide />
              <span className="badge badge-kind live-badge">{c.trueLive ? "● LIVE" : "● ALWAYS ON"}</span>
              <span className="badge viewers">{c.viewers} watching</span>
              <div className="channel-info">{c.blurb}</div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <div className="brand-name big">
            Movie<span className="grad-text">Box</span> Web
          </div>
          <p className="dim">
            A premium 3D reimagining of the terminal classic MovieBox-TUI. This web edition streams a real,
            openly-licensed catalog — NASA films, public-domain classics and Blender open movies — from one
            keyboard-first interface.
          </p>
          <div className="provider-strip">
            <span className="badge">MovieBox</span>
            <span className="badge">4KHDHub</span>
            <span className="badge">Dramachi</span>
            <span className="badge">BDIX</span>
            <span className="badge">Stremio addons</span>
            <span className="badge">M3U / IPTV</span>
          </div>
        </div>
        <div className="footer-col">
          <h4>Editions</h4>
          <a href="https://github.com/mesamirh/MovieBox-Tui" target="_blank" rel="noreferrer">
            MovieBox-TUI (original)
          </a>
          <a href="https://mesamirh.github.io/MovieBox-Tui/" target="_blank" rel="noreferrer">
            TUI documentation
          </a>
          <span className="dim">Rust source snapshot in /tui</span>
        </div>
        <div className="footer-col">
          <h4>Privacy</h4>
          <span className="dim">Zero telemetry, zero analytics.</span>
          <span className="dim">Favorites, history and themes live only in your browser&apos;s local storage.</span>
        </div>
        <div className="footer-col">
          <h4>Media &amp; license</h4>
          <span className="dim">NASA footage is public domain (nasa.gov).</span>
          <span className="dim">Classic films via Wikimedia Commons / public domain.</span>
          <span className="dim">Blender open movies: CC-BY, Blender Foundation.</span>
          <span className="dim">Live channels: public test streams, Apple &amp; Mux demo HLS.</span>
        </div>
      </div>
      <div className="footer-legal">
        <span>
          All streams come from openly-licensed, free-to-distribute sources and play directly in your browser;
          no accounts, no tracking. Users remain responsible for complying with local laws.
        </span>
        <span>© {new Date().getFullYear()} MovieBox-Web contributors</span>
      </div>
    </footer>
  );
}
