# MovieBox-Web

**A premium 3D web edition of [MovieBox-TUI](https://github.com/mesamirh/MovieBox-Tui) — plus the original Rust terminal source, carried over untouched.**

MovieBox started as a terminal interface (TUI) to find, download, and stream movies, TV shows, anime, Asian dramas and live TV through local media players. This repository reimagines that experience as a modern, cinematic web app built with Next.js and React — while keeping the original terminal application in this same repository for reference and use.

---

## Repository layout

```
MovieBox-Web/
├── web/                  # Premium 3D web edition (Next.js 15 + React 19 + TypeScript)
│   ├── app/              # App router: layout, page, global design system (globals.css)
│   ├── components/       # Poster cards, coverflow, modal, player, overlays, rails…
│   └── lib/              # Demo catalog, theme definitions, local storage stores, generative art
├── tui/                  # Original MovieBox-TUI source (Rust) — see tui/README.md
├── LICENSE-MIT           # Upstream license (MIT)
└── LICENSE-APACHE        # Upstream license (Apache-2.0)
```

## The web edition

A single-page, fully client-side showcase of the MovieBox experience — **with a real, playable catalog**:

- **Hero coverflow** — a 3D rotating poster ring with drag, arrows, auto-rotate and keyboard control.
- **Discover catalog** — dozens of playable titles across Movies & Docs, Series, Animation and World Cinema, with category tabs, genre chips, search and sorting.
- **Real streaming player** — every title plays actual media: NASA films and documentaries (public domain), public-domain classics via Wikimedia Commons (`His Girl Friday`, `The Immigrant`, `Steamboat Willie`, …), and Blender open movies (`Big Buck Bunny`, `Tears of Steel`, `Sintel`). MP4/WebM direct files and HLS both supported (hls.js), with buffering state, error recovery, resume-from-progress, mute, fullscreen and keyboard controls (`space`, `←`/`→` ±10 s, `M`, `F`).
- **Real downloads** — the 3-worker download queue fetches actual files with streaming progress, HTTP-Range pause/resume, and saves the finished MP4/WebM to your device; if CORS blocks the in-app fetch it hands off to the browser's own downloader.
- **Live TV & IPTV** — a real HLS channel wall: a true 24/7 live broadcast (Unified Streaming demo) plus Apple/Mux public test streams, with LIVE vs ALWAYS-ON badges and simulated viewer counts.
- **Generative cover art** — every poster and backdrop is rendered deterministically from the title, so the app ships zero image assets and never shows a broken image.
- **Detail modal** — resolution picker, subtitle chips, season and episode selection for series (real per-episode streams).
- **Command palette** — press `/` (or `Ctrl/Cmd + K`) for the TUI's slash commands: `/help`, `/themes`, `/movies`, `/tv`, `/anime`, `/dramas`, `/live`, `/downloads`, `/favorites`.
- **Keyboard-first** — `?` shortcuts, `T` themes, `D` downloads, `j` / `k` vim-style scrolling, `←` / `→` coverflow.
- **10 themes** — Midnight Neon, Aurora, Sunset Ember, Crimson Reel, Emerald Noir, Cyber Lime, Royal Amethyst, Ocean Deep, Sakura Dusk, Mono Platinum.
- **Local-first privacy** — favorites, history, downloads and theme live only in `localStorage`. Zero telemetry, zero analytics, no backend.

> **Note:** all media in the web catalog comes from openly-licensed, free-to-distribute sources — NASA (public domain), Wikimedia Commons (public domain), Blender Foundation (CC-BY) and public HLS test streams. Nothing is scraped from paid providers. Wire the catalog to your own licensed provider endpoints if you build on it.

### Run the web app

```bash
cd web
npm install
npm run dev        # http://localhost:3000
```

Production:

```bash
npm run build
npm start
```

## The original TUI

The upstream Rust application is preserved under [`tui/`](tui/README.md), with its own README, docs, install scripts and tests. Build it from source:

```bash
cd tui
cargo build --release --locked
```

See the [upstream repository](https://github.com/mesamirh/MovieBox-Tui) for Homebrew / Scoop / Termux installs, release verification and full documentation.

## Attribution & license

- Upstream project: **MovieBox-TUI** by [mesamirh](https://github.com/mesamirh) — https://github.com/mesamirh/MovieBox-Tui
- Upstream code is dual-licensed under [MIT](LICENSE-MIT) or [Apache-2.0](LICENSE-APACHE); the `tui/` snapshot in this repository retains the original source, and the license files are kept at the root.
- The `web/` edition in this repository is a new, independent frontend that reuses the MovieBox concept, feature set and theme ideas with attribution.

## Disclaimer

The web edition streams only openly-licensed media from its own catalog (NASA public-domain footage, public-domain films via Wikimedia Commons, Blender open movies, public test streams) and hosts or stores nothing itself. Users are responsible for complying with local laws.
