"use client";

import { useEffect, useRef } from "react";

function rng(seed) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const gauss = (rand) => Math.sqrt(-2 * Math.log(rand() || 1e-9)) * Math.cos(2 * Math.PI * rand());

function useCanvas(paint) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    let frame;
    const redraw = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const W = canvas.clientWidth;
        const H = canvas.clientHeight;
        if (!W || !H) return;
        canvas.width = Math.round(W * dpr);
        canvas.height = Math.round(H * dpr);
        const ctx = canvas.getContext("2d");
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        paint(ctx, W, H);
      });
    };
    const observer = new ResizeObserver(redraw);
    observer.observe(canvas);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [paint]);
  return ref;
}

// A face-on two-armed spiral. The page tilts and squashes it into perspective
// and spins it with CSS, so it is painted only once.
function paintGalaxy(ctx, W) {
  const rand = rng(11);
  const c = W / 2;
  const R = W * 0.48;

  const halo = ctx.createRadialGradient(c, c, 0, c, c, R);
  halo.addColorStop(0, "rgba(190, 200, 230, 0.16)");
  halo.addColorStop(0.5, "rgba(150, 165, 205, 0.05)");
  halo.addColorStop(1, "rgba(150, 165, 205, 0)");
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, W, W);

  const count = Math.round(W * 46);
  for (let i = 0; i < count; i++) {
    const arm = rand() < 0.5 ? 0 : Math.PI;
    const disk = rand() < 0.28;
    const t = disk ? Math.abs(gauss(rand)) * 0.38 : 0.06 + Math.pow(rand(), 0.85) * 0.94;
    const spread = disk ? Math.PI : 0.2 + t * 0.12;
    const theta = disk ? rand() * Math.PI * 2 : arm + t * 5.2 + gauss(rand) * spread;
    const r = Math.min(t, 1) * R + gauss(rand) * W * 0.008;
    const x = c + Math.cos(theta) * r;
    const y = c + Math.sin(theta) * r;
    const inner = Math.max(0, 1 - t * 1.6);
    ctx.globalAlpha = (0.25 + rand() * 0.65) * (1 - t * 0.5) * (disk ? 0.6 : 1);
    ctx.fillStyle = rand() < inner ? "#f3e3c4" : rand() < 0.03 ? "#e9b9c4" : "#c6d1ec";
    const s = rand() < 0.03 ? 1.8 : 0.6 + rand() * 0.7;
    ctx.fillRect(x, y, s, s);
  }

  ctx.globalAlpha = 1;
  const core = ctx.createRadialGradient(c, c, 0, c, c, W * 0.13);
  core.addColorStop(0, "rgba(255, 246, 225, 0.95)");
  core.addColorStop(0.25, "rgba(246, 222, 180, 0.5)");
  core.addColorStop(1, "rgba(220, 200, 170, 0)");
  ctx.fillStyle = core;
  ctx.fillRect(0, 0, W, W);
}

function paintField(ctx, W, H) {
  const rand = rng(3);
  // Kept sparse on purpose: the page should feel mostly empty.
  const count = Math.round((W * H) / 5200);
  for (let i = 0; i < count; i++) {
    ctx.globalAlpha = 0.12 + rand() * 0.5;
    ctx.fillStyle = rand() < 0.22 ? "#e8c68f" : "#d9e1f2";
    const s = rand() < 0.05 ? 1.6 : 0.6 + rand() * 0.6;
    ctx.beginPath();
    ctx.arc(rand() * W, rand() * H, s / 2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

export function GalaxyCanvas({ className }) {
  const ref = useCanvas(paintGalaxy);
  return <canvas ref={ref} aria-hidden="true" className={className} />;
}

export function StarField({ className }) {
  const ref = useCanvas(paintField);
  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
