"use client";

import { useEffect, useRef } from "react";

// A seeded RNG keeps the river identical on every visit and resize.
function rng(seed) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function gauss(rand) {
  return Math.sqrt(-2 * Math.log(rand() || 1e-9)) * Math.cos(2 * Math.PI * rand());
}

function draw(canvas, { tilt, density, scaleWidth, band }) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const W = canvas.clientWidth;
  const H = canvas.clientHeight;
  if (!W || !H) return;
  canvas.width = Math.round(W * dpr);
  canvas.height = Math.round(H * dpr);
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, W, H);

  const rand = rng(7);
  // Wiggle and width follow the content width, not the page, so the band stays
  // in step with the stars that sit on it.
  const unit = Math.min(W, scaleWidth);
  const span = tilt ? Math.hypot(W, H) : H;
  const center = (t) => band * unit * (0.016 * Math.sin(t * 8.2 + 0.4) + 0.011 * Math.sin(t * 19 + 1.7) - 0.006);
  const half = (t) => band * unit * (0.05 + 0.016 * Math.sin(t * 5.1 + 1) + 0.01 * Math.sin(t * 13 + 2));

  ctx.save();
  ctx.translate(W / 2, H / 2);
  if (tilt) ctx.rotate(tilt);
  ctx.translate(0, -span / 2);

  // Soft glow under the band.
  for (let i = 0; i <= 70; i++) {
    const t = i / 70;
    const y = t * span;
    const r = half(t) * 3;
    const g = ctx.createRadialGradient(center(t), y, 0, center(t), y, r);
    g.addColorStop(0, "rgba(150, 170, 215, 0.05)");
    g.addColorStop(0.35, "rgba(150, 170, 215, 0.02)");
    g.addColorStop(1, "rgba(150, 170, 215, 0)");
    ctx.fillStyle = g;
    ctx.fillRect(center(t) - r, y - r, r * 2, r * 2);
  }

  // The dust itself: dense in the middle, thinning toward the banks.
  const count = Math.round(unit * span * density);
  for (let i = 0; i < count; i++) {
    const t = rand();
    const y = t * span;
    const d = gauss(rand) * 0.55;
    const x = center(t) + d * half(t) + gauss(rand) * 2;
    const near = Math.max(0, 1 - Math.abs(d) / 1.6);
    const warm = rand() < 0.12;
    ctx.globalAlpha = (0.18 + rand() * 0.62) * (0.3 + near * 0.7);
    ctx.fillStyle = warm ? "#f3d6a8" : "#dfe6f5";
    const s = rand() < 0.04 ? 1.4 : 0.45 + rand() * 0.6;
    ctx.fillRect(x, y, s, s);
  }

  // A dark rift threads down the middle.
  ctx.globalCompositeOperation = "destination-out";
  for (let i = 0; i < count * 0.18; i++) {
    const t = rand();
    const x = center(t) + half(t) * (0.12 * Math.sin(t * 11 + 3)) + gauss(rand) * half(t) * 0.08;
    ctx.globalAlpha = 0.25;
    ctx.fillRect(x, t * span, 1.6, 1.6);
  }
  ctx.globalCompositeOperation = "source-over";

  // Two faint dust lanes cross the band at an angle.
  [[-0.12, 0.47, 0.13, 0.58], [0.0, 0.62, 0.09, 0.67]].forEach(([x0, y0, x1, y1]) => {
    for (let i = 0; i < unit * 0.7; i++) {
      const k = rand();
      ctx.globalAlpha = 0.08 + rand() * 0.18;
      ctx.fillStyle = rand() < 0.4 ? "#f0cfa0" : "#c9d3ea";
      ctx.fillRect(unit * (x0 + (x1 - x0) * k) + gauss(rand) * 3, span * (y0 + (y1 - y0) * k) + gauss(rand) * 3, 0.8, 0.8);
    }
  });
  ctx.restore();

  // Field stars across the whole sky.
  const field = Math.round((W * H) / 2600);
  for (let i = 0; i < field; i++) {
    ctx.globalAlpha = 0.15 + rand() * 0.55;
    ctx.fillStyle = "#e6ecf8";
    const s = rand() < 0.06 ? 1.5 : 0.7 + rand() * 0.5;
    ctx.fillRect(rand() * W, rand() * H, s, s);
  }
  ctx.globalAlpha = 1;
}

export default function SilverRiver({ className, tilt = 0, density = 0.009, scaleWidth = 1100, band = 1 }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    let frame;
    const redraw = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => draw(canvas, { tilt, density, scaleWidth, band }));
    };
    const observer = new ResizeObserver(redraw);
    observer.observe(canvas);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [tilt, density, scaleWidth, band]);
  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
