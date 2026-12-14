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

A single-page, fully client-side showcase of the MovieBox experience:

- **Hero coverflow** — a 3D rotating poster ring with drag, arrows, auto-rotate and keyboard control.
- **Discover catalog** — 59 curated demo titles across movies, TV series, anime and Asian dramas, with category tabs, genre chips, search and sorting.
- **Generative cover art** — every poster and backdrop is rendered deterministically from the title (layered gradients, patterns, grain), so the app ships zero image assets and never shows a broken image.
- **Detail modal** — resolution picker (4K / 1080p / 720p / 480p / Auto), multi-language subtitle chips, season and episode selection for series.
- **Preview player** — a simulated full-screen player with seekable progress; watch progress feeds "Continue watching".
- **Downloads drawer** — a parallel download queue with 3 workers, live speed readouts, pause / resume / cancel, mirroring the TUI's HTTP range engine.
- **Live TV & IPTV** — a channel wall with simulated viewer counts.
- **Command palette** — press `/` (or `Ctrl/Cmd + K`) for the TUI's slash commands: `/help`, `/themes`, `/movies`, `/tv`, `/anime`, `/dramas`, `/live`, `/downloads`, `/favorites`.
- **Keyboard-first** — `?` shortcuts, `T` themes, `D` downloads, `j` / `k` vim-style scrolling, `←` / `→` coverflow.
- **10 themes** — Midnight Neon, Aurora, Sunset Ember, Crimson Reel, Emerald Noir, Cyber Lime, Royal Amethyst, Ocean Deep, Sakura Dusk, Mono Platinum.
- **Local-first privacy** — favorites, history, downloads and theme live only in `localStorage`. Zero telemetry, zero analytics, no backend.

> **Note:** the catalog metadata is demo content for illustration (publicly well-known titles with approximate ratings). The web edition does not host, scrape or stream any media — it is a UI. Wire it to your own provider endpoints if you build on it.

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

Neither the TUI nor this web UI hosts or stores media. Users are responsible for complying with local laws.
