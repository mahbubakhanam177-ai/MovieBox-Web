export interface ThemeDef {
  id: string;
  name: string;
  swatch: [string, string];
}

export const THEMES: ThemeDef[] = [
  { id: "midnight", name: "Midnight Neon", swatch: ["#7c5cff", "#22d3ee"] },
  { id: "aurora", name: "Aurora Borealis", swatch: ["#10b981", "#22d3ee"] },
  { id: "ember", name: "Sunset Ember", swatch: ["#fb923c", "#f43f5e"] },
  { id: "crimson", name: "Crimson Reel", swatch: ["#ef4444", "#fb7185"] },
  { id: "jade", name: "Emerald Noir", swatch: ["#34d399", "#facc15"] },
  { id: "cyber", name: "Cyber Lime", swatch: ["#a3e635", "#2dd4bf"] },
  { id: "royal", name: "Royal Amethyst", swatch: ["#a855f7", "#fbbf24"] },
  { id: "abyss", name: "Ocean Deep", swatch: ["#3b82f6", "#14b8a6"] },
  { id: "sakura", name: "Sakura Dusk", swatch: ["#f472b6", "#c4b5fd"] },
  { id: "platinum", name: "Mono Platinum", swatch: ["#94a3b8", "#e2e8f0"] },
];

export const DEFAULT_THEME = "midnight";
