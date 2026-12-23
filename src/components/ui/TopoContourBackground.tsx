"use client";

import { useEffect, useRef } from "react";

interface AccentDot {
  x: number;
  y: number;
  r: number;
  color: string;
  stroke: string;
  phase: number;
}

type Point = [number, number];
type Segment = [Point, Point];

const MORPH_SPEED = 0.2;
const CONTOUR_LEVELS = [-0.95, -0.58, -0.22, 0.15, 0.52, 0.88, 1.25, 1.62];

const ACCENT_DOTS: readonly AccentDot[] = [
  { x: 0.13, y: 0.14, r: 3.4, color: "#8884ff", stroke: "#5d58e0", phase: 0.3 },
  { x: 0.88, y: 0.18, r: 3.2, color: "#6ee7b7", stroke: "#34d399", phase: 1.7 },
  { x: 0.06, y: 0.72, r: 3.0, color: "#6ee7b7", stroke: "#34d399", phase: 3.1 },
  { x: 0.85, y: 0.71, r: 3.6, color: "#8884ff", stroke: "#5d58e0", phase: 4.5 },
  { x: 0.22, y: 0.89, r: 3.1, color: "#8884ff", stroke: "#5d58e0", phase: 2.2 },
  { x: 0.53, y: 0.11, r: 2.6, color: "#a5b4fc", stroke: "#818cf8", phase: 5.0 },
  { x: 0.68, y: 0.86, r: 2.8, color: "#6ee7b7", stroke: "#34d399", phase: 0.9 },
];

// Smooth organic scalar field generating flowing topographic elevation rings
function fieldValue(x: number, y: number, t: number): number {
  const nx = x * 0.0038;
  const ny = y * 0.0044;

  const wx =
    nx +
    0.34 * Math.sin(ny * 2.1 + t * 0.55) +
    0.2 * Math.cos(nx * 1.4 - t * 0.35);
  const wy =
    ny +
    0.32 * Math.cos(nx * 1.8 - t * 0.45) +
    0.22 * Math.sin(ny * 2.3 + t * 0.3);

  const v1 = Math.sin(wx * 2.5 + t * 0.22) * Math.cos(wy * 2.1 - t * 0.18);
  const v2 = 0.56 * Math.sin((wx + wy) * 1.8 - t * 0.16);
  const v3 = 0.4 * Math.cos(wx * 1.5 - wy * 2.4 + t * 0.14);

  const cx1 = 3.2 + 0.26 * Math.sin(t * 0.3);
  const cy1 = 1.65 + 0.2 * Math.cos(t * 0.25);
  const hill1 = 1.05 * Math.exp(-((wx - cx1) ** 2 + (wy - cy1) ** 2) * 0.72);

  const cx2 = 0.95 + 0.22 * Math.cos(t * 0.22);
  const cy2 = 2.1 + 0.18 * Math.sin(t * 0.28);
  const hill2 = 0.82 * Math.exp(-((wx - cx2) ** 2 + (wy - cy2) ** 2) * 0.95);

  const cx3 = 4.6 + 0.18 * Math.sin(t * 0.24 + 1.2);
  const cy3 = 2.9 + 0.18 * Math.cos(t * 0.2 + 0.8);
  const hill3 = 0.78 * Math.exp(-((wx - cx3) ** 2 + (wy - cy3) ** 2) * 0.88);

  return v1 * 0.65 + v2 + v3 + hill1 + hill2 + hill3;
}

function interp(v0: number, v1: number, level: number): number {
  const denom = v1 - v0;
  if (Math.abs(denom) < 1e-6) return 0.5;
  return Math.max(0, Math.min(1, (level - v0) / denom));
}

function extractSegments(
  grid: Float32Array,
  cols: number,
  rows: number,
  cellX: number,
  cellY: number,
  level: number
): Segment[] {
  const segs: Segment[] = [];

  for (let r = 0; r < rows - 1; r += 1) {
    const rowOff = r * cols;
    const y0 = r * cellY;
    const y1 = y0 + cellY;
    for (let c = 0; c < cols - 1; c += 1) {
      const x0 = c * cellX;
      const x1 = x0 + cellX;

      const tl = grid[rowOff + c];
      const tr = grid[rowOff + c + 1];
      const br = grid[rowOff + cols + c + 1];
      const bl = grid[rowOff + cols + c];

      let code = 0;
      if (tl >= level) code |= 8;
      if (tr >= level) code |= 4;
      if (br >= level) code |= 2;
      if (bl >= level) code |= 1;
      if (code === 0 || code === 15) continue;

      const top: Point = [x0 + interp(tl, tr, level) * cellX, y0];
      const right: Point = [x1, y0 + interp(tr, br, level) * cellY];
      const bottom: Point = [x0 + interp(bl, br, level) * cellX, y1];
      const left: Point = [x0, y0 + interp(tl, bl, level) * cellY];

      switch (code) {
        case 1:
        case 14:
          segs.push([left, bottom]);
          break;
        case 2:
        case 13:
          segs.push([bottom, right]);
          break;
        case 3:
        case 12:
          segs.push([left, right]);
          break;
        case 4:
        case 11:
          segs.push([top, right]);
          break;
        case 5:
          segs.push([left, top], [bottom, right]);
          break;
        case 6:
        case 9:
          segs.push([top, bottom]);
          break;
        case 7:
        case 8:
          segs.push([left, top]);
          break;
        case 10:
          segs.push([left, bottom], [top, right]);
          break;
        default:
          break;
      }
    }
  }

  return segs;
}

function pointKey(p: Point): string {
  return `${Math.round(p[0] * 10)},${Math.round(p[1] * 10)}`;
}

function chainSegments(segs: Segment[]): Point[][] {
  const adjacency = new Map<string, Array<{ i: number; end: 0 | 1 }>>();

  for (let i = 0; i < segs.length; i += 1) {
    const k0 = pointKey(segs[i][0]);
    const k1 = pointKey(segs[i][1]);
    let list0 = adjacency.get(k0);
    if (!list0) {
      list0 = [];
      adjacency.set(k0, list0);
    }
    let list1 = adjacency.get(k1);
    if (!list1) {
      list1 = [];
      adjacency.set(k1, list1);
    }
    list0.push({ i, end: 0 });
    list1.push({ i, end: 1 });
  }

  const used = new Uint8Array(segs.length);
  const polylines: Point[][] = [];

  for (let i = 0; i < segs.length; i += 1) {
    if (used[i]) continue;
    used[i] = 1;
    const line: Point[] = [segs[i][0], segs[i][1]];

    let growing = true;
    while (growing) {
      growing = false;
      const adj = adjacency.get(pointKey(line[line.length - 1]));
      if (!adj) break;
      for (const entry of adj) {
        if (!used[entry.i]) {
          used[entry.i] = 1;
          line.push(entry.end === 0 ? segs[entry.i][1] : segs[entry.i][0]);
          growing = true;
          break;
        }
      }
    }

    growing = true;
    while (growing) {
      growing = false;
      const adj = adjacency.get(pointKey(line[0]));
      if (!adj) break;
      for (const entry of adj) {
        if (!used[entry.i]) {
          used[entry.i] = 1;
          line.unshift(entry.end === 0 ? segs[entry.i][1] : segs[entry.i][0]);
          growing = true;
          break;
        }
      }
    }

    if (line.length >= 4) polylines.push(line);
  }

  return polylines;
}

function strokeSmoothLine(ctx: CanvasRenderingContext2D, pts: Point[]): void {
  if (pts.length < 2) return;
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length - 1; i += 1) {
    const mx = (pts[i][0] + pts[i + 1][0]) * 0.5;
    const my = (pts[i][1] + pts[i + 1][1]) * 0.5;
    ctx.quadraticCurveTo(pts[i][0], pts[i][1], mx, my);
  }
  const last = pts[pts.length - 1];
  ctx.lineTo(last[0], last[1]);
  ctx.stroke();
}

export function TopoContourBackground() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;
    if (!wrapper || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduceMotion = motionQuery.matches;
    let isDark = document.documentElement.classList.contains("dark");
    let isVisible = true;
    let isPageVisible = !document.hidden;

    let width = 0;
    let height = 0;
    let time = 0;
    let lastTs = 0;
    let rafId = 0;

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      width = Math.max(260, Math.round(rect.width));
      height = Math.max(260, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = Math.round(width * dpr);
      canvas!.height = Math.round(height * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawFrame() {
      // Base atmospheric backdrop matching active light or dark theme
      ctx!.fillStyle = isDark ? "#0b101b" : "#f7f9fd";
      ctx!.fillRect(0, 0, width, height);

      // Subtle atmospheric lavender & mint wash
      const grad = ctx!.createRadialGradient(
        width * 0.72,
        height * 0.35,
        24,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.85
      );
      if (isDark) {
        grad.addColorStop(0, "rgba(79, 70, 229, 0.16)");
        grad.addColorStop(0.55, "rgba(11, 16, 27, 0)");
        grad.addColorStop(1, "rgba(16, 185, 129, 0.08)");
      } else {
        grad.addColorStop(0, "rgba(225, 228, 254, 0.36)");
        grad.addColorStop(0.55, "rgba(246, 248, 253, 0)");
        grad.addColorStop(1, "rgba(232, 245, 242, 0.28)");
      }
      ctx!.fillStyle = grad;
      ctx!.fillRect(0, 0, width, height);

      const targetCell = width < 640 ? 20 : 22;
      const cols = Math.min(74, Math.max(22, Math.round(width / targetCell) + 1));
      const rows = Math.min(48, Math.max(20, Math.round(height / targetCell) + 1));
      const cellX = width / (cols - 1);
      const cellY = height / (rows - 1);

      const grid = new Float32Array(cols * rows);
      for (let r = 0; r < rows; r += 1) {
        const y = r * cellY;
        for (let c = 0; c < cols; c += 1) {
          grid[r * cols + c] = fieldValue(c * cellX, y, time);
        }
      }

      ctx!.lineCap = "round";
      ctx!.lineJoin = "round";

      for (let li = 0; li < CONTOUR_LEVELS.length; li += 1) {
        const segs = extractSegments(
          grid,
          cols,
          rows,
          cellX,
          cellY,
          CONTOUR_LEVELS[li]
        );
        if (segs.length === 0) continue;

        const isMajor = li % 2 === 0;
        ctx!.strokeStyle = isDark
          ? isMajor
            ? "rgba(149, 144, 255, 0.24)"
            : "rgba(124, 134, 214, 0.13)"
          : isMajor
            ? "rgba(136, 132, 228, 0.30)"
            : "rgba(155, 162, 222, 0.20)";
        ctx!.lineWidth = isMajor ? 1.2 : 0.95;

        const polylines = chainSegments(segs);
        for (let p = 0; p < polylines.length; p += 1) {
          strokeSmoothLine(ctx!, polylines[p]);
        }
      }

      // Soft scattered accent dots echoing background 2
      for (let i = 0; i < ACCENT_DOTS.length; i += 1) {
        const d = ACCENT_DOTS[i];
        const px =
          (d.x + Math.sin(time * 0.45 + d.phase) * 0.014) * width;
        const py =
          (d.y + Math.cos(time * 0.38 + d.phase) * 0.018) * height;
        const breath = 1 + 0.14 * Math.sin(time * 1.1 + d.phase);

        ctx!.beginPath();
        ctx!.arc(px, py, d.r * 2.1 * breath, 0, Math.PI * 2);
        ctx!.fillStyle = d.color;
        ctx!.globalAlpha = isDark ? 0.2 : 0.12;
        ctx!.fill();

        ctx!.globalAlpha = isDark ? 0.78 : 0.88;
        ctx!.beginPath();
        ctx!.arc(px, py, d.r, 0, Math.PI * 2);
        ctx!.fillStyle = d.color;
        ctx!.fill();
        ctx!.lineWidth = 1;
        ctx!.strokeStyle = d.stroke;
        ctx!.globalAlpha = isDark ? 0.55 : 0.5;
        ctx!.stroke();
        ctx!.globalAlpha = 1;
      }
    }

    function stopLoop() {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      lastTs = 0;
    }

    function tick(ts: number) {
      if (!lastTs) lastTs = ts;
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      time += dt * MORPH_SPEED;
      drawFrame();
      rafId = window.requestAnimationFrame(tick);
    }

    function syncLoop() {
      if (!reduceMotion && isVisible && isPageVisible) {
        if (!rafId) rafId = window.requestAnimationFrame(tick);
      } else {
        stopLoop();
        drawFrame();
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        syncLoop();
      },
      { threshold: 0 }
    );
    observer.observe(wrapper);

    function onResize() {
      resize();
      drawFrame();
    }

    function onMotionChange(e: MediaQueryListEvent) {
      reduceMotion = e.matches;
      syncLoop();
    }

    function onVisibilityChange() {
      isPageVisible = !document.hidden;
      syncLoop();
    }

    const themeObserver = new MutationObserver(() => {
      const nextDark = document.documentElement.classList.contains("dark");
      if (nextDark === isDark) return;
      isDark = nextDark;
      drawFrame();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    resize();
    syncLoop();

    window.addEventListener("resize", onResize);
    motionQuery.addEventListener("change", onMotionChange);
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      stopLoop();
      observer.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("resize", onResize);
      motionQuery.removeEventListener("change", onMotionChange);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-clip"
    >
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden">
        <canvas ref={canvasRef} className="block h-full w-full" />
      </div>
    </div>
  );
}
