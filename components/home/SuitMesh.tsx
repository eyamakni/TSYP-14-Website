"use client";

import { useEffect, useRef } from "react";

/**
 * The noosphere mesh that keeps turning into Wonderland's playing-card suits.
 * The same nodes and links are used throughout: they form a globe, drift
 * apart, and settle into a heart, a spade, a diamond, a club.
 */

type P3 = [number, number, number];
type RGB = [number, number, number];

const COUNT = 230;
const HOLD = 2.6; // seconds a shape stays formed
const MORPH = 1.9; // seconds between two shapes

const AMBER: RGB = [240, 164, 104];
const PINK: RGB = [244, 114, 182];
const LILAC: RGB = [205, 180, 255];

/* Outlines in a 100 x 100 box. */
const SUITS = {
  heart: "M50 90 C20 66 6 50 6 31 C6 16 17 8 28 8 C38 8 46 14 50 24 C54 14 62 8 72 8 C83 8 94 16 94 31 C94 50 80 66 50 90Z",
  spade:
    "M50 5 C62 24 92 38 92 60 C92 73 82 80 72 80 C64 80 57 76 53 69 C54 80 57 89 65 95 L35 95 C43 89 46 80 47 69 C43 76 36 80 28 80 C18 80 8 73 8 60 C8 38 38 24 50 5Z",
  diamond: "M50 4 C58 22 70 38 85 50 C70 62 58 78 50 96 C42 78 30 62 15 50 C30 38 42 22 50 4Z",
  club: "M50 5 C62 5 71 14 71 26 C71 32 69 37 65 41 C68 39 71 38 75 38 C87 38 95 47 95 59 C95 71 86 79 75 79 C66 79 58 74 54 66 C55 79 58 89 66 95 L34 95 C42 89 45 79 46 66 C42 74 34 79 25 79 C14 79 5 71 5 59 C5 47 13 38 25 38 C29 38 32 39 35 41 C31 37 29 32 29 26 C29 14 38 5 50 5Z",
};

function seeded(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function globe(): P3[] {
  return Array.from({ length: COUNT }, (_, i) => {
    const y = 1 - (2 * (i + 0.5)) / COUNT;
    const r = Math.sqrt(1 - y * y);
    const a = i * Math.PI * (3 - Math.sqrt(5));
    return [Math.cos(a) * r, y, Math.sin(a) * r];
  });
}

function suit(d: string, ctx: CanvasRenderingContext2D, rnd: () => number): P3[] {
  const el = document.createElementNS("http://www.w3.org/2000/svg", "path");
  el.setAttribute("d", d);
  const len = el.getTotalLength();
  const area = new Path2D(d);
  const outline = Math.round(COUNT * 0.6);
  const pts: P3[] = [];
  for (let i = 0; i < outline; i++) {
    const p = el.getPointAtLength((i / outline) * len);
    pts.push([p.x / 50 - 1, p.y / 50 - 1, (rnd() - 0.5) * 0.16]);
  }
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  while (pts.length < COUNT) {
    const x = rnd() * 100;
    const y = rnd() * 100;
    if (ctx.isPointInPath(area, x, y)) pts.push([x / 50 - 1, y / 50 - 1, (rnd() - 0.5) * 0.34]);
  }
  ctx.restore();
  // Shuffle so the outline is not always drawn by the same nodes.
  for (let i = pts.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [pts[i], pts[j]] = [pts[j], pts[i]];
  }
  return pts;
}

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

export default function SuitMesh({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const rnd = seeded(15);
    const sphere = globe();
    const shapes: { pts: P3[]; color: RGB; round: boolean }[] = [
      { pts: sphere, color: AMBER, round: true },
      { pts: suit(SUITS.heart, ctx, rnd), color: PINK, round: false },
      { pts: suit(SUITS.spade, ctx, rnd), color: LILAC, round: false },
      { pts: sphere, color: AMBER, round: true },
      { pts: suit(SUITS.diamond, ctx, rnd), color: PINK, round: false },
      { pts: suit(SUITS.club, ctx, rnd), color: LILAC, round: false },
    ];
    const nodes = Array.from({ length: COUNT }, () => ({
      delay: rnd() * 0.35,
      out: 0.35 + rnd() * 0.9,
      twist: (rnd() - 0.5) * 2.4,
      size: 0.8 + rnd() * 1.3,
    }));
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0;
    let h = 0;
    let frame = 0;
    let time = 0;
    let last = 0;
    const px = new Float32Array(COUNT);
    const py = new Float32Array(COUNT);
    const pz = new Float32Array(COUNT);

    const draw = () => {
      const step = HOLD + MORPH;
      const k = Math.floor(time / step);
      const from = shapes[k % shapes.length];
      const to = shapes[(k + 1) % shapes.length];
      const m = Math.max(0, (time - k * step - HOLD) / MORPH);
      const size = Math.min(w, h) * 0.38;

      // The globe spins; suits only sway so they stay readable.
      const spin = time * 0.35;
      const sway = Math.sin(time * 0.8) * 0.42;

      const place = (shape: typeof from, i: number): P3 => {
        const [x, y, z] = shape.pts[i];
        const a = shape.round ? spin : sway;
        return [x * Math.cos(a) + z * Math.sin(a), y, z * Math.cos(a) - x * Math.sin(a)];
      };

      for (let i = 0; i < COUNT; i++) {
        const n = nodes[i];
        const t = ease(Math.min(1, Math.max(0, (m - n.delay) / 0.65)));
        const a = place(from, i);
        const b = t > 0 ? place(to, i) : a;
        const loose = Math.sin(t * Math.PI);
        const swell = 1 + loose * n.out;
        const x = mix(a[0], b[0], t) * swell;
        const y = mix(a[1], b[1], t) * swell;
        const turn = loose * n.twist;
        const z = mix(a[2], b[2], t);
        const persp = 1 / (1 - z * 0.18);
        px[i] = w / 2 + (x * Math.cos(turn) - y * Math.sin(turn)) * size * persp;
        py[i] = h / 2 + (x * Math.sin(turn) + y * Math.cos(turn)) * size * persp;
        pz[i] = z;
      }

      const c = ease(Math.min(1, m));
      const rgb = from.color.map((v, i) => Math.round(mix(v, to.color[i], c))).join(",");

      ctx.clearRect(0, 0, w, h);
      const reach = size * mix(from.round ? 0.4 : 0.27, to.round ? 0.4 : 0.27, c);
      ctx.lineWidth = 0.8;
      for (let i = 0; i < COUNT; i++) {
        for (let j = i + 1; j < COUNT; j++) {
          const dx = px[i] - px[j];
          if (dx > reach || dx < -reach) continue;
          const dy = py[i] - py[j];
          const d = Math.hypot(dx, dy, (pz[i] - pz[j]) * size);
          if (d > reach) continue;
          const depth = 0.35 + 0.325 * (pz[i] + 1);
          ctx.strokeStyle = `rgba(${rgb},${(1 - d / reach) * 0.95 * depth})`;
          ctx.beginPath();
          ctx.moveTo(px[i], py[i]);
          ctx.lineTo(px[j], py[j]);
          ctx.stroke();
        }
      }
      for (let i = 0; i < COUNT; i++) {
        ctx.fillStyle = `rgba(${rgb},${0.4 + 0.3 * (pz[i] + 1)})`;
        ctx.beginPath();
        ctx.arc(px[i], py[i], nodes[i].size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    const tick = (now: number) => {
      // A first frame can be stamped slightly before `last`.
      time += Math.max(0, Math.min(0.05, (now - last) / 1000));
      last = now;
      draw();
      frame = requestAnimationFrame(tick);
    };

    // Without motion, show one formed heart.
    if (still) time = HOLD + MORPH;

    const sized = new ResizeObserver(resize);
    sized.observe(canvas);
    const seen = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame);
      if (e.isIntersecting && !still) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    });
    seen.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      sized.disconnect();
      seen.disconnect();
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
