"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * A quiet peer-to-peer network: nodes drift, and every few seconds a message
 * is "gossiped" from one peer and propagates hop by hop along the edges,
 * the way blocks and attestations spread through a consensus network.
 */
type Node = { x: number; y: number; vx: number; vy: number; lit: number };
type Pulse = { from: number; to: number; t: number; hop: number };

export function NetworkGraph({
  className,
  style,
  density = 0.00009,
  linkDistance = 120,
}: {
  className?: string;
  style?: React.CSSProperties;
  density?: number;
  linkDistance?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let w = 0;
    let h = 0;
    let nodes: Node[] = [];
    let pulses: Pulse[] = [];
    let neighbours: number[][] = [];
    let seen = new Set<number>();
    let lastGossip = 0;
    let visible = true;

    // Resolve the theme colour (may be oklch) to "r,g,b" by painting one pixel.
    const probe = document.createElement("canvas");
    probe.width = probe.height = 1;
    const pctx = probe.getContext("2d", { willReadFrequently: true });
    const color = () => {
      if (!pctx) return "0,0,0";
      pctx.clearRect(0, 0, 1, 1);
      pctx.fillStyle = getComputedStyle(canvas).color || "#000";
      pctx.fillRect(0, 0, 1, 1);
      const [r, g, b] = pctx.getImageData(0, 0, 1, 1).data;
      return `${r},${g},${b}`;
    };
    let rgb = color();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(18, Math.min(70, Math.round(w * h * density)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.15,
        lit: 0,
      }));
      pulses = [];
      rgb = color();
    };

    const computeNeighbours = () => {
      neighbours = nodes.map(() => []);
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          if (dx * dx + dy * dy < linkDistance * linkDistance) {
            neighbours[i].push(j);
            neighbours[j].push(i);
          }
        }
      }
    };

    const gossip = () => {
      const origin = Math.floor(Math.random() * nodes.length);
      seen = new Set([origin]);
      nodes[origin].lit = 1;
      for (const n of neighbours[origin] ?? []) {
        pulses.push({ from: origin, to: n, t: 0, hop: 0 });
      }
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, w, h);

      if (!reduced) {
        for (const n of nodes) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > w) n.vx *= -1;
          if (n.y < 0 || n.y > h) n.vy *= -1;
          n.lit *= 0.965;
        }
      }
      computeNeighbours();

      // edges
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        for (const j of neighbours[i]) {
          if (j < i) continue;
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          const a = (1 - d / linkDistance) * 0.18;
          ctx.strokeStyle = `rgba(${rgb},${a})`;
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.stroke();
        }
      }

      // gossip pulses
      if (!reduced) {
        if (time - lastGossip > 3200 || (pulses.length === 0 && time - lastGossip > 1600)) {
          lastGossip = time;
          gossip();
        }
        const next: Pulse[] = [];
        for (const p of pulses) {
          p.t += 0.03;
          const a = nodes[p.from];
          const b = nodes[p.to];
          if (!a || !b) continue;
          if (p.t >= 1) {
            if (!seen.has(p.to)) {
              seen.add(p.to);
              b.lit = 1;
              if (p.hop < 6) {
                for (const n of neighbours[p.to] ?? []) {
                  if (!seen.has(n)) next.push({ from: p.to, to: n, t: 0, hop: p.hop + 1 });
                }
              }
            }
            continue;
          }
          const x = a.x + (b.x - a.x) * p.t;
          const y = a.y + (b.y - a.y) * p.t;
          ctx.fillStyle = `rgba(${rgb},0.75)`;
          ctx.beginPath();
          ctx.arc(x, y, 1.6, 0, Math.PI * 2);
          ctx.fill();
          next.push(p);
        }
        pulses = next;
      }

      // nodes
      for (const n of nodes) {
        ctx.fillStyle = `rgba(${rgb},${0.25 + n.lit * 0.6})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, 1.8 + n.lit * 1.6, 0, Math.PI * 2);
        ctx.fill();
        if (n.lit > 0.05) {
          ctx.strokeStyle = `rgba(${rgb},${n.lit * 0.35})`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, 4 + (1 - n.lit) * 10, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      if (!reduced && visible) raf = requestAnimationFrame(draw);
    };

    resize();
    raf = requestAnimationFrame(draw);

    const ro = new ResizeObserver(() => resize());
    ro.observe(canvas);

    const io = new IntersectionObserver(([entry]) => {
      const was = visible;
      visible = entry.isIntersecting;
      if (visible && !was && !reduced) raf = requestAnimationFrame(draw);
    });
    io.observe(canvas);

    const mo = new MutationObserver(() => (rgb = color()));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      mo.disconnect();
    };
  }, [density, linkDistance]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      style={style}
      className={cn("pointer-events-none block text-foreground", className)}
    />
  );
}
