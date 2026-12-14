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
  country?: string;
  quality: string[];
  subs: string[];
  featured?: boolean;
  trending?: boolean;
  fresh?: boolean;
}

export interface Channel {
  id: string;
  name: string;
  category: string;
  viewers: string;
  blurb: string;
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
}

export const KIND_LABEL: Record<Kind, string> = {
  movie: "Movies",
  tv: "TV Series",
  anime: "Anime",
  drama: "Asian Dramas",
  live: "Live TV",
};
