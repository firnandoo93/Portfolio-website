"use client";

import { useEffect, useRef } from "react";

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  color: string;
}

interface PulseWave {
  x: number;
  y: number;
  r: number;
  alpha: number;
}

const NODE_COLORS_LIGHT = ["#5D58E0", "#8884FF", "#A18DDA"] as const;
const NODE_COLORS_DARK = ["#A5A1FF", "#817CFC", "#C4B8F6"] as const;

export function NeuralGraphBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const container = canvas.parentElement;
    if (!container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduceMotion = motionQuery.matches;
    let isDark = document.documentElement.classList.contains("dark");

    let width = 0;
    let height = 0;
    let rafId = 0;
    const nodes: NodePoint[] = [];
    const pulses: PulseWave[] = [];
    const pointer = { x: -9999, y: -9999, active: false };

    function seedNodes() {
      nodes.length = 0;
      const count = Math.min(
        68,
        Math.max(28, Math.floor((width * height) / 16000))
      );
      const palette = isDark ? NODE_COLORS_DARK : NODE_COLORS_LIGHT;
      for (let i = 0; i < count; i += 1) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          r: 1.8 + Math.random() * 2.2,
          color: palette[i % palette.length],
        });
      }
    }

    function resize() {
      const rect = container!.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = Math.max(1, Math.floor(width * dpr));
      canvas!.height = Math.max(1, Math.floor(height * dpr));
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (nodes.length === 0) {
        seedNodes();
      } else {
        for (const n of nodes) {
          n.x = Math.min(width, Math.max(0, n.x));
          n.y = Math.min(height, Math.max(0, n.y));
        }
      }
    }

    function drawFrame() {
      ctx!.clearRect(0, 0, width, height);

      // Subtle background coordinate grid
      ctx!.strokeStyle = isDark
        ? "rgba(149, 144, 255, 0.055)"
        : "rgba(136, 132, 255, 0.065)";
      ctx!.lineWidth = 1;
      for (let x = 0; x < width; x += 40) {
        ctx!.beginPath();
        ctx!.moveTo(x, 0);
        ctx!.lineTo(x, height);
        ctx!.stroke();
      }
      for (let y = 0; y < height; y += 40) {
        ctx!.beginPath();
        ctx!.moveTo(0, y);
        ctx!.lineTo(width, y);
        ctx!.stroke();
      }

      if (!reduceMotion) {
        for (const n of nodes) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;

          if (pointer.active) {
            const dx = pointer.x - n.x;
            const dy = pointer.y - n.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 170 && dist > 1) {
              n.x += dx * 0.004;
              n.y += dy * 0.004;
            }
          }
        }
      }

      const edgeRgb = isDark ? "165, 161, 255" : "93, 88, 224";

      // Connect nearby nodes
      const maxEdgeDist = 140;
      for (let i = 0; i < nodes.length; i += 1) {
        for (let j = i + 1; j < nodes.length; j += 1) {
          const dist = Math.hypot(
            nodes[i].x - nodes[j].x,
            nodes[i].y - nodes[j].y
          );
          if (dist < maxEdgeDist) {
            const alpha = (1 - dist / maxEdgeDist) * (isDark ? 0.28 : 0.24);
            ctx!.strokeStyle = `rgba(${edgeRgb}, ${alpha.toFixed(3)})`;
            ctx!.lineWidth = 1;
            ctx!.beginPath();
            ctx!.moveTo(nodes[i].x, nodes[i].y);
            ctx!.lineTo(nodes[j].x, nodes[j].y);
            ctx!.stroke();
          }
        }
      }

      // Pointer attraction edges
      if (pointer.active) {
        for (const n of nodes) {
          const dist = Math.hypot(pointer.x - n.x, pointer.y - n.y);
          if (dist < 175) {
            const alpha = (1 - dist / 175) * (isDark ? 0.58 : 0.5);
            ctx!.strokeStyle = `rgba(${edgeRgb}, ${alpha.toFixed(3)})`;
            ctx!.lineWidth = 1.25;
            ctx!.beginPath();
            ctx!.moveTo(pointer.x, pointer.y);
            ctx!.lineTo(n.x, n.y);
            ctx!.stroke();
          }
        }
      }

      // Nodes
      for (const n of nodes) {
        const boost = pointer.active
          ? Math.max(0, 1 - Math.hypot(pointer.x - n.x, pointer.y - n.y) / 175)
          : 0;
        ctx!.fillStyle = n.color;
        ctx!.globalAlpha = (isDark ? 0.45 : 0.35) + boost * 0.5;
        ctx!.beginPath();
        ctx!.arc(n.x, n.y, n.r + boost * 2, 0, Math.PI * 2);
        ctx!.fill();
      }
      ctx!.globalAlpha = 1;

      // Click pulse waves
      for (let i = pulses.length - 1; i >= 0; i -= 1) {
        const p = pulses[i];
        if (!reduceMotion) {
          p.r += 4.2;
          p.alpha -= 0.018;
        }
        if (p.alpha <= 0) {
          pulses.splice(i, 1);
          continue;
        }
        ctx!.strokeStyle = `rgba(${edgeRgb}, ${p.alpha.toFixed(3)})`;
        ctx!.lineWidth = 1.5;
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx!.stroke();
      }
    }

    function loop() {
      drawFrame();
      rafId = window.requestAnimationFrame(loop);
    }

    function onPointerMove(e: PointerEvent) {
      const rect = container!.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    }

    function onPointerLeave() {
      pointer.active = false;
    }

    function onClick(e: MouseEvent) {
      const target = e.target as HTMLElement | null;
      if (target?.closest("a, button")) return;
      if (reduceMotion) return;
      const rect = container!.getBoundingClientRect();
      pulses.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        r: 8,
        alpha: 0.65,
      });
    }

    function onMotionChange(e: MediaQueryListEvent) {
      reduceMotion = e.matches;
    }

    const themeObserver = new MutationObserver(() => {
      const nextDark = document.documentElement.classList.contains("dark");
      if (nextDark === isDark) return;
      isDark = nextDark;
      const palette = isDark ? NODE_COLORS_DARK : NODE_COLORS_LIGHT;
      for (let i = 0; i < nodes.length; i += 1) {
        nodes[i].color = palette[i % palette.length];
      }
      drawFrame();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    resize();
    loop();

    window.addEventListener("resize", resize);
    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerleave", onPointerLeave);
    container.addEventListener("click", onClick);
    motionQuery.addEventListener("change", onMotionChange);

    return () => {
      window.cancelAnimationFrame(rafId);
      themeObserver.disconnect();
      window.removeEventListener("resize", resize);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
      container.removeEventListener("click", onClick);
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 block h-full w-full"
      />
      {/* Soft radial glow & readability scrim behind the left copy */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 86% 18%, rgb(var(--color-primary) / 0.14) 0%, transparent 46%), radial-gradient(ellipse at 24% 52%, rgb(var(--color-bg) / 0.85) 0%, rgb(var(--color-bg) / 0.35) 56%, transparent 82%)",
        }}
      />
    </>
  );
}
