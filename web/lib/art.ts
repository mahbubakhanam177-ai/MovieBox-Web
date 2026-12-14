/** Deterministic pseudo-random derived from a seed string. */
export function hashSeed(seed: string): number {
  let h = 5381;
  for (let i = 0; i < seed.length; i++) {
    h = (h * 33) ^ seed.charCodeAt(i);
  }
  return Math.abs(h);
}

export interface ArtSpec {
  hueA: number;
  hueB: number;
  angle: number;
  pattern: number;
  orbX: number;
  orbY: number;
}

const PATTERNS = 6;

export function artSpec(seed: string): ArtSpec {
  const h = hashSeed(seed);
  const hueA = h % 360;
  const hueB = (hueA + 36 + ((h >> 4) % 96)) % 360;
  return {
    hueA,
    hueB,
    angle: (h >> 2) % 360,
    pattern: h % PATTERNS,
    orbX: 22 + ((h >> 6) % 56),
    orbY: 16 + ((h >> 8) % 48),
  };
}

/** CSS background layers for the generative cover art. */
export function artBackground(spec: ArtSpec, dark = false): string {
  const { hueA, hueB, angle, pattern, orbX, orbY } = spec;
  const ca = `hsl(${hueA} 72% ${dark ? "20%" : "46%"})`;
  const cb = `hsl(${hueB} 82% ${dark ? "14%" : "58%"})`;
  const orb = `radial-gradient(ellipse 62% 48% at ${orbX}% ${orbY}%, hsl(${hueB} 90% 62% / 0.55), transparent 68%)`;

  switch (pattern) {
    case 0:
      return [
        orb,
        `repeating-radial-gradient(circle at ${orbX}% ${orbY}%, transparent 0 34px, hsl(${hueA} 80% 60% / 0.14) 34px 36px)`,
        `linear-gradient(${angle}deg, ${ca}, ${cb} 60%, hsl(${hueA} 60% 10% / 0.9))`,
      ].join(", ");
    case 1:
      return [
        orb,
        `repeating-linear-gradient(${angle + 12}deg, hsl(${hueB} 85% 55% / 0.10) 0 2px, transparent 2px 26px)`,
        `linear-gradient(${angle}deg, ${cb}, ${ca} 55%, hsl(${hueB} 60% 9% / 0.92))`,
      ].join(", ");
    case 2:
      return [
        orb,
        `repeating-linear-gradient(0deg, hsl(${hueA} 80% 60% / 0.12) 0 1.5px, transparent 1.5px 22px)`,
        `repeating-linear-gradient(90deg, hsl(${hueA} 80% 60% / 0.12) 0 1.5px, transparent 1.5px 22px)`,
        `linear-gradient(${angle}deg, ${ca}, hsl(${hueB} 70% 16% / 0.95) 70%)`,
      ].join(", ");
    case 3:
      return [
        orb,
        `conic-gradient(from ${angle}deg at ${orbX}% ${orbY}%, hsl(${hueB} 90% 60% / 0.22), transparent 22%, hsl(${hueA} 90% 60% / 0.22) 40%, transparent 58%, hsl(${hueB} 90% 60% / 0.22) 76%, transparent 94%)`,
        `linear-gradient(${angle}deg, hsl(${hueA} 65% 14% / 0.98), ${cb} 120%)`,
      ].join(", ");
    case 4:
      return [
        orb,
        `repeating-linear-gradient(${angle}deg, transparent 0 48px, hsl(${hueB} 85% 58% / 0.16) 48px 96px)`,
        `repeating-linear-gradient(${angle + 90}deg, transparent 0 48px, hsl(${hueA} 85% 58% / 0.12) 48px 96px)`,
        `linear-gradient(${angle}deg, ${cb}, hsl(${hueA} 60% 12% / 0.94))`,
      ].join(", ");
    default:
      return [
        orb,
        `repeating-conic-gradient(from ${angle}deg at ${100 - orbX}% ${100 - orbY}%, hsl(${hueA} 85% 58% / 0.10) 0deg 6deg, transparent 6deg 18deg)`,
        `linear-gradient(${angle}deg, hsl(${hueB} 70% 15% / 0.97), ${ca} 130%)`,
      ].join(", ");
  }
}

/** Deterministic runtime for movies (demo simulation, 88-154 min). */
export function fakeRuntime(id: string): string {
  const m = 88 + (hashSeed(id + "rt") % 67);
  return `${Math.floor(m / 60)}h ${m % 60}m`;
}

/** Deterministic viewer count for live channels (demo simulation). */
export function fakeViewers(id: string): string {
  const v = 800 + (hashSeed(id + "vw") % 42000);
  return v >= 1000 ? `${(v / 1000).toFixed(1)}k` : String(v);
}
