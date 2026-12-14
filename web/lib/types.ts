export type Kind = "movie" | "tv" | "anime" | "drama" | "live";

export interface Title {
  id: string;
  title: string;
  kind: Exclude<Kind, "live">;
  year: number;
  rating: number;
  genres: string[];
  blurb: string;
  runtime?: string;
  seasons?: number;
  episodes?: number[];
  /** Per-season episode counts resolved into playable streams, one per episode (cycled if fewer). */
  episodeSrcs?: string[];
  country?: string;
  quality: string[];
  subs: string[];
  featured?: boolean;
  trending?: boolean;
  fresh?: boolean;
  /** Direct video URL (mp4 / webm) for this title. */
  src?: string;
  /** License / attribution shown in the player. */
  license?: string;
  source?: string;
}

export interface Channel {
  id: string;
  name: string;
  category: string;
  viewers: string;
  blurb: string;
  /** HLS stream URL for the channel. */
  src: string;
  /** True 24/7 live stream (no seek bar); otherwise an always-on VOD loop. */
  trueLive?: boolean;
}

export interface HistoryEntry {
  id: string;
  progress: number;
  episode?: string;
  at: number;
}

export interface DownloadItem {
  key: string;
  titleId: string;
  label: string;
  quality: string;
  sizeMB: number;
  progress: number;
  speedMbps: number;
  status: "queued" | "downloading" | "paused" | "done";
  /** Real file URL backing this download (mp4/webm). */
  src?: string;
  bytes?: number;
  /** Suggested file name for the saved download. */
  filename?: string;
  /** True when the file was handed to the browser without an in-app blob save. */
  external?: boolean;
}

export const KIND_LABEL: Record<Kind, string> = {
  movie: "Movies & Docs",
  tv: "Series",
  anime: "Animation",
  drama: "World Cinema",
  live: "Live TV",
};
