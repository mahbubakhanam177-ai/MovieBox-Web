"use client";

import type { Kind } from "@/lib/types";

const KIND_LABEL: Record<Kind, string> = {
  movie: "Movies & Docs",
  tv: "Series",
  anime: "Animation",
  drama: "World Cinema",
  live: "Live TV",
};

export default function Navbar({
  onPalette,
  onThemes,
  onDownloads,
  onShortcuts,
  activeCount,
  favCount,
  tab,
  setTab,
}: {
  onPalette: () => void;
  onThemes: () => void;
  onDownloads: () => void;
  onShortcuts: () => void;
  activeCount: number;
  favCount: number;
  tab: Kind | "all";
  setTab: (k: Kind | "all") => void;
}) {
  return (
    <header className="nav glass">
      <a className="brand" href="#top" aria-label="MovieBox home">
        <span className="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 32 32" width="22" height="22">
            <defs>
              <linearGradient id="bm" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="var(--accent-a)" />
                <stop offset="1" stopColor="var(--accent-b)" />
              </linearGradient>
            </defs>
            <rect x="2" y="6" width="28" height="20" rx="5" fill="none" stroke="url(#bm)" strokeWidth="2.4" />
            <path d="M13 12l8 4-8 4z" fill="url(#bm)" />
          </svg>
        </span>
        <span className="brand-name">
          Movie<span className="grad-text">Box</span>
        </span>
        <span className="brand-badge">WEB EDITION</span>
      </a>

      <nav className="nav-links" aria-label="Catalog sections">
        {(["all", "movie", "tv", "anime", "drama", "live"] as Array<Kind | "all">).map((k) => (
          <button
            key={k}
            className={`nav-link ${tab === k ? "on" : ""}`}
            onClick={() => {
              setTab(k);
              document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            {k === "all" ? "Discover" : KIND_LABEL[k]}
          </button>
        ))}
        <button
          className="nav-link"
          onClick={() => {
            setTab("all");
            document.getElementById("mylist")?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          My List {favCount > 0 && <span className="count-pill">{favCount}</span>}
        </button>
      </nav>

      <div className="nav-actions">
        <button className="icon-btn" onClick={onPalette} aria-label="Search and commands" title="Search / commands ( / )">
          ⌕
        </button>
        <button className="icon-btn" onClick={onThemes} aria-label="Themes" title="Themes (T)">
          ◐
        </button>
        <button className="icon-btn dl" onClick={onDownloads} aria-label="Downloads" title="Downloads (D)">
          ⇩
          {activeCount > 0 && <span className="dl-badge">{activeCount}</span>}
        </button>
        <button className="icon-btn" onClick={onShortcuts} aria-label="Keyboard shortcuts" title="Shortcuts ( ? )">
          ?
        </button>
      </div>
    </header>
  );
}
