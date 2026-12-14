"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Starfield from "@/components/Starfield";
import Navbar from "@/components/Navbar";
import Coverflow from "@/components/Coverflow";
import PosterCard from "@/components/PosterCard";
import DetailModal, { Player, type PlayerSpec } from "@/components/DetailModal";
import { CommandPalette, DownloadsDrawer, ShortcutsModal, ThemesModal, Toasts, type Command } from "@/components/Overlays";
import { Rail, LiveTV, Footer } from "@/components/Sections";
import { CHANNELS, TITLES } from "@/lib/catalog";
import type { Channel, DownloadItem, Kind, Title } from "@/lib/types";
import { useDownloads, useFavorites, useHistory, useTheme, toast } from "@/lib/store";
import { downloadEngine } from "@/lib/downloader";

type Tab = Kind | "all";
type SortKey = "trending" | "rating" | "year" | "title";

const TAB_ORDER: Array<Tab> = ["all", "movie", "tv", "anime", "drama", "live"];
const TAB_LABEL: Record<Tab, string> = {
  all: "All",
  movie: "Movies & Docs",
  tv: "Series",
  anime: "Animation",
  drama: "World Cinema",
  live: "Live TV",
};

export default function Home() {
  const { theme, setTheme } = useTheme();
  const { ids: favIds, toggle: toggleFav, isFav } = useFavorites();
  const { entries: history, record } = useHistory();
  const downloads = useDownloads();

  const [tab, setTab] = useState<Tab>("all");
  const [genre, setGenre] = useState<string>("All");
  const [sort, setSort] = useState<SortKey>("trending");
  const [query, setQuery] = useState("");
  const [detail, setDetail] = useState<Title | null>(null);
  const [player, setPlayer] = useState<PlayerSpec | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [themesOpen, setThemesOpen] = useState(false);

  /* ---------- derived data ---------- */

  const featured = useMemo(() => TITLES.filter((t) => t.featured), []);
  const trending = useMemo(() => TITLES.filter((t) => t.trending).slice(0, 12), []);
  const fresh = useMemo(() => TITLES.filter((t) => t.fresh).slice(0, 12), []);

  const genres = useMemo(() => {
    const base = TITLES.filter((t) => tab === "all" || t.kind === tab);
    return ["All", ...Array.from(new Set(base.flatMap((t) => t.genres))).sort()];
  }, [tab]);

  const catalog = useMemo(() => {
    const s = query.trim().toLowerCase();
    let list = TITLES.filter((t) => tab === "all" || t.kind === tab);
    if (genre !== "All") list = list.filter((t) => t.genres.includes(genre));
    if (s) list = list.filter((t) => t.title.toLowerCase().includes(s) || t.genres.some((g) => g.toLowerCase().includes(s)));
    const sorted = [...list];
    switch (sort) {
      case "rating":
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      case "year":
        sorted.sort((a, b) => b.year - a.year);
        break;
      case "title":
        sorted.sort((a, b) => a.title.localeCompare(b.title));
        break;
      default:
        sorted.sort((a, b) => Number(!!b.trending) - Number(!!a.trending) || b.rating - a.rating);
    }
    return sorted;
  }, [tab, genre, sort, query]);

  const favTitles = useMemo(() => favIds.map((id) => TITLES.find((t) => t.id === id)).filter(Boolean) as Title[], [favIds]);
  const continueWatching = useMemo(() => history.map((h) => ({ entry: h, title: TITLES.find((t) => t.id === h.id) })).filter((x) => x.title), [history]);
  const activeDownloads = downloads.items.filter((i) => i.status === "downloading" || i.status === "queued").length;
  const progressOf = useCallback(
    (id: string) => {
      const h = history.find((e) => e.id === id);
      return h ? { progress: h.progress, episode: h.episode } : undefined;
    },
    [history]
  );

  /* ---------- actions ---------- */

  const openDetail = useCallback((t: Title) => setDetail(t), []);

  const play = useCallback(
    (t: Title, quality: string, subtitle: string, episode?: string, live = false, srcOverride?: string) => {
      let src = srcOverride;
      if (!src) {
        if (!live && t.episodeSrcs?.length) {
          const m = episode?.match(/E(\d+)/);
          const ep = m ? Number(m[1]) : 1;
          src = t.episodeSrcs[(ep - 1) % t.episodeSrcs.length];
        }
        src = src || t.src;
      }
      if (!src) {
        toast("No stream attached to this title", "⚠");
        return;
      }
      setDetail(null);
      const h = history.find((e) => e.id === t.id);
      const resumePct = h && h.progress > 1 && h.progress < 95 ? h.progress : 0;
      setPlayer({ title: t, quality, subtitle, episode, live, src, license: t.license, resumePct });
      if (!live) record(t.id, Math.max(2, resumePct), episode);
    },
    [record, history]
  );

  const watchChannel = useCallback(
    (c: Channel) => {
      const pseudo: Title = {
        id: c.id,
        title: c.name,
        kind: "movie",
        year: 2026,
        rating: 8.0,
        genres: [c.category],
        blurb: c.blurb,
        quality: ["HLS"],
        subs: ["English"],
        src: c.src,
        license: c.trueLive ? "True 24/7 broadcast" : "Public test stream · loops",
      };
      setPlayer({ title: pseudo, quality: "HLS", subtitle: "English", live: true, src: c.src, license: pseudo.license });
    },
    []
  );

  const download = useCallback(
    (t: Title, quality: string, episode?: string) => {
      let src = t.src;
      if (episode && t.episodeSrcs?.length) {
        const m = episode.match(/E(\d+)/);
        const ep = m ? Number(m[1]) : 1;
        src = t.episodeSrcs[(ep - 1) % t.episodeSrcs.length];
      }
      if (!src) {
        toast("No downloadable source for this title", "⚠");
        return;
      }
      const sizeMB = quality === "4K" ? 24500 + (t.id.length * 137) % 9000 : quality === "1080p" ? 8200 + (t.id.length * 89) % 3600 : quality === "720p" ? 4300 : 2100;
      const safe = (s: string) => s.replace(/[^\w\s.-]+/g, "").replace(/\s+/g, ".").slice(0, 60);
      const ext = src.toLowerCase().includes(".webm") ? "webm" : "mp4";
      const item: DownloadItem = {
        key: `${t.id}-${quality}-${episode ?? "full"}-${Date.now()}`,
        titleId: t.id,
        label: episode ?? (t.seasons ? "Full season pack" : "Full movie"),
        quality,
        sizeMB,
        progress: 0,
        speedMbps: 0,
        status: "queued",
        src,
        filename: `${safe(t.title)}${episode ? "." + safe(episode) : ""} [${quality}].${ext}`,
      };
      downloads.enqueue(item);
      downloadEngine.start(item);
      toast(`${episode ?? t.title} queued · fetching real file`, "⇩");
    },
    [downloads]
  );

  const handleFav = useCallback(
    (id: string) => {
      const now = toggleFav(id);
      const t = TITLES.find((x) => x.id === id);
      toast(now ? `${t?.title} added to My List` : `${t?.title} removed`, now ? "♥" : "♡");
    },
    []
  );

  /* ---------- command palette ---------- */

  const commands: Command[] = useMemo(
    () => [
      { cmd: "/help", desc: "Keyboard shortcuts", run: () => setShortcutsOpen(true) },
      { cmd: "/themes", desc: "Switch between 10 themes", run: () => setThemesOpen(true) },
      { cmd: "/settings", desc: "Open the theme picker (settings)", run: () => setThemesOpen(true) },
      { cmd: "/downloads", desc: "Open the downloads drawer", run: () => setDrawerOpen(true) },
      { cmd: "/favorites", desc: "Jump to My List", run: () => { setTab("all"); document.getElementById("mylist")?.scrollIntoView({ behavior: "smooth" }); } },
      { cmd: "/movies", desc: "Filter the catalog to movies", run: () => { setTab("movie"); setGenre("All"); document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" }); } },
      { cmd: "/tv", desc: "Filter the catalog to TV series", run: () => { setTab("tv"); setGenre("All"); document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" }); } },
      { cmd: "/anime", desc: "Filter the catalog to anime", run: () => { setTab("anime"); setGenre("All"); document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" }); } },
      { cmd: "/dramas", desc: "Filter to Asian dramas", run: () => { setTab("drama"); setGenre("All"); document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" }); } },
      { cmd: "/live", desc: "Jump to Live TV & IPTV", run: () => { setTab("all"); document.getElementById("livetv")?.scrollIntoView({ behavior: "smooth" }); } },
    ],
    []
  );

  /* ---------- global keyboard shortcuts ---------- */

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const typing = target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT";
      if (typing) return;
      if (e.key === "?" ) { setShortcutsOpen((v) => !v); }
      else if (e.key === "/") { e.preventDefault(); setPaletteOpen(true); }
      else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setPaletteOpen(true); }
      else if (e.key.toLowerCase() === "t") setThemesOpen((v) => !v);
      else if (e.key.toLowerCase() === "d") setDrawerOpen((v) => !v);
      else if (e.key.toLowerCase() === "j") window.scrollBy({ top: 420, behavior: "smooth" });
      else if (e.key.toLowerCase() === "k") window.scrollBy({ top: -420, behavior: "smooth" });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  /* ---------- welcome ---------- */

  useEffect(() => {
    const t = setTimeout(() => toast("Tip: press / for commands, ? for shortcuts", "✦"), 1200);
    return () => clearTimeout(t);
  }, []);

  return (
    <div id="top">
      <Starfield />
      <div className="bg-blobs" aria-hidden="true">
        <div className="blob b1" />
        <div className="blob b2" />
        <div className="blob b3" />
      </div>
      <div className="grain-page" aria-hidden="true" />

      <Navbar
        onPalette={() => setPaletteOpen(true)}
        onThemes={() => setThemesOpen(true)}
        onDownloads={() => setDrawerOpen(true)}
        onShortcuts={() => setShortcutsOpen(true)}
        activeCount={activeDownloads}
        favCount={favIds.length}
        tab={tab}
        setTab={setTab}
      />

      <main>
        {/* ---------------- hero ---------------- */}
        <section className="hero">
          <div className="hero-copy">
            <span className="kicker glass">
              <span className="pulse-dot" /> Terminal classic · reborn for the web
            </span>
            <h1 className="hero-h1">
              Your whole media universe,
              <br />
              in one <span className="grad-text">gorgeous 3D box.</span>
            </h1>
            <p className="hero-sub">
              A real, playable catalog: NASA films and documentaries, public-domain classics, Blender open
              movies and live HLS streams — with resolution and subtitle pickers, a parallel download queue
              that saves actual files, ten themes and keyboard-first controls. Zero telemetry, everything
              stays on your device.
            </p>
            <div className="hero-ctas">
              <button className="btn btn-primary btn-lg" onClick={() => openDetail(featured[0])}>
                ▶ Start watching
              </button>
              <button
                className="btn btn-ghost btn-lg"
                onClick={() => document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" })}
              >
                Browse catalog
              </button>
            </div>
            <div className="hero-stats">
              <div className="stat glass">
                <span className="stat-num">{TITLES.length}</span>
                <span className="stat-label">playable titles</span>
              </div>
              <div className="stat glass">
                <span className="stat-num">{CHANNELS.length}</span>
                <span className="stat-label">live streams</span>
              </div>
              <div className="stat glass">
                <span className="stat-num">10</span>
                <span className="stat-label">themes</span>
              </div>
              <div className="stat glass">
                <span className="stat-num">0</span>
                <span className="stat-label">telemetry</span>
              </div>
            </div>
          </div>
          <div className="hero-stage">
            <Coverflow titles={featured} onOpen={openDetail} />
            <div className="hero-floor" aria-hidden="true" />
          </div>
        </section>

        {/* ---------------- rails ---------------- */}
        {continueWatching.length > 0 && (
          <Rail
            title="Continue watching"
            subtitle="Picks up where you left off — stored locally, like the TUI history file."
            items={continueWatching.map((x) => x.title!)}
            onOpen={openDetail}
            isFav={isFav}
            onToggleFav={handleFav}
            progressOf={progressOf}
          />
        )}
        <Rail
          title="Trending now"
          subtitle="What everyone is queuing up tonight."
          items={trending}
          onOpen={openDetail}
          isFav={isFav}
          onToggleFav={handleFav}
        />
        <Rail
          title="New this season"
          subtitle="Fresh arrivals across movies, series and anime."
          items={fresh}
          onOpen={openDetail}
          isFav={isFav}
          onToggleFav={handleFav}
        />
        {favTitles.length > 0 && (
          <Rail
            id="mylist"
            title="My List"
            subtitle="Your favorites — a tap of ♡ keeps them here."
            items={favTitles}
            onOpen={openDetail}
            isFav={isFav}
            onToggleFav={handleFav}
          />
        )}

        {/* ---------------- catalog ---------------- */}
        <section className="catalog" id="catalog">
          <div className="rail-head">
            <div>
              <h2 className="rail-title">Discover</h2>
              <p className="rail-sub">{catalog.length} titles · filter by category, genre or search.</p>
            </div>
          </div>

          <div className="toolbar glass">
            <div className="tabs" role="tablist" aria-label="Category">
              {TAB_ORDER.map((k) => (
                <button
                  key={k}
                  role="tab"
                  aria-selected={tab === k}
                  className={`tab ${tab === k ? "on" : ""}`}
                  onClick={() => {
                    setTab(k);
                    setGenre("All");
                  }}
                >
                  {TAB_LABEL[k]}
                </button>
              ))}
            </div>
            <div className="toolbar-row">
              <div className="chip-row">
                {genres.map((g) => (
                  <button key={g} className={`chip ${genre === g ? "on" : ""}`} onClick={() => setGenre(g)}>
                    {g}
                  </button>
                ))}
              </div>
              <div className="toolbar-right">
                <input
                  className="search-input"
                  placeholder="Search catalog…"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label="Search catalog"
                />
                <select className="sort-select" value={sort} onChange={(e) => setSort(e.target.value as SortKey)} aria-label="Sort">
                  <option value="trending">Sort: Trending</option>
                  <option value="rating">Sort: Rating</option>
                  <option value="year">Sort: Newest</option>
                  <option value="title">Sort: A–Z</option>
                </select>
              </div>
            </div>
          </div>

          {catalog.length === 0 ? (
            <div className="empty glass">
              <p className="empty-title">Nothing matched.</p>
              <p className="dim">Try a different genre or clear the search box.</p>
            </div>
          ) : (
            <div className="grid">
              {catalog.map((t) => (
                <PosterCard key={t.id} title={t} onOpen={openDetail} isFav={isFav(t.id)} onToggleFav={handleFav} />
              ))}
            </div>
          )}
        </section>

        <LiveTV channels={CHANNELS} onWatch={watchChannel} />
      </main>

      <Footer />

      {/* ---------------- overlays ---------------- */}
      {detail && (
        <DetailModal
          title={detail}
          onClose={() => setDetail(null)}
          onPlay={play}
          onDownload={download}
          isFav={isFav(detail.id)}
          onToggleFav={handleFav}
        />
      )}
      {player && <Player spec={player} onClose={() => setPlayer(null)} onProgress={(id, p, ep) => record(id, p, ep)} />}
      <DownloadsDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        items={downloads.items}
        setItems={downloads.setItems}
        update={downloads.update}
        remove={downloads.remove}
        clearDone={downloads.clearDone}
      />
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        commands={commands}
        onPickTitle={(t) => {
          const real = TITLES.find((x) => x.id === t.id) ?? t;
          setTab("all");
          openDetail(real);
        }}
      />
      <ShortcutsModal open={shortcutsOpen} onClose={() => setShortcutsOpen(false)} />
      <ThemesModal open={themesOpen} onClose={() => setThemesOpen(false)} theme={theme} setTheme={setTheme} />
      <Toasts />
    </div>
  );
}
