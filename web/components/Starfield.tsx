"use client";

import { useEffect, useRef } from "react";

interface P {
  x: number;
  y: number;
  z: number;
  r: number;
  vx: number;
  vy: number;
  tw: number;
}

/** Lightweight starfield canvas with slow parallax drift and twinkle. */
export default function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    let raf = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.scale(dpr, dpr);

    const N = Math.min(220, Math.floor((w * h) / 9000));
    const stars: P[] = Array.from({ length: N }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      z: 0.25 + Math.random() * 0.75,
      r: 0.4 + Math.random() * 1.5,
      vx: -0.06 - Math.random() * 0.14,
      vy: 0.02 + Math.random() * 0.05,
      tw: Math.random() * Math.PI * 2,
    }));

    let mx = 0.5;
    let my = 0.5;
    const onMove = (e: MouseEvent) => {
      mx = e.clientX / window.innerWidth;
      my = e.clientY / window.innerHeight;
    };
    const onResize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
    };

    const accent = getComputedStyle(document.documentElement).getPropertyValue("--accent-b").trim() || "#22d3ee";

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      const px = (mx - 0.5) * 18;
      const py = (my - 0.5) * 12;
      for (const s of stars) {
        s.x += s.vx * s.z;
        s.y += s.vy * s.z;
        s.tw += 0.02;
        if (s.x < -4) s.x = w + 4;
        if (s.y > h + 4) s.y = -4;
        const tw = 0.55 + 0.45 * Math.sin(s.tw);
        ctx.beginPath();
        ctx.arc(s.x + px * s.z, s.y + py * s.z, s.r * s.z, 0, Math.PI * 2);
        ctx.fillStyle = s.z > 0.8 ? accent : "rgba(235,240,255,0.9)";
        ctx.globalAlpha = 0.14 + s.z * 0.4 * tw;
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(tick);
    };
    tick();

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={ref} className="starfield" aria-hidden="true" />;
}
