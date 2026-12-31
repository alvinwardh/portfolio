"use client";

import { useEffect, useRef } from "react";

// Loose dots that settle into a grid as a slow band passes over them, or near the mouse.
export function Dots({ onBlue = false, className }: { onBlue?: boolean; className: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const root = document.documentElement;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const mouse = { x: -999, y: -999 };
    let width = 0;
    let height = 0;
    let gap = 40;
    let color = "";
    let warm = "";
    let raf = 0;
    let visible = true;

    const readTheme = () => {
      const style = getComputedStyle(root);
      color = onBlue ? "255,255,255" : style.getPropertyValue("--dot");
      warm = onBlue ? "255,170,130" : style.getPropertyValue("--dot-warm");
    };

    const resize = () => {
      const ratio = Math.min(devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      gap = onBlue ? 30 : width < 861 ? 34 : 40;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const draw = (t: number) => {
      const box = canvas.getBoundingClientRect();
      const size = gap / 12;
      const strength = onBlue ? 0.62 : 1;
      ctx.clearRect(0, 0, width, height);
      for (let row = -1; row * gap < height + gap; row++) {
        for (let col = -1; col * gap < width + gap; col++) {
          const x = (col + 0.5) * gap;
          const y = (row + 0.5) * gap;
          const band = Math.sin(x * 0.0032 + y * 0.0022 - t * 0.45) * 1.7 + 0.1;
          const near = 2 - Math.hypot(x + box.left - mouse.x, y + box.top - mouse.y) / 110;
          let order = Math.min(1, Math.max(0, band, near));
          order = order * order * (3 - 2 * order);
          const seed = col * 12.9 + row * 78.2;
          const drift = ((1 - order) * gap) / 40;
          const px = x + drift * (Math.sin(t * 0.5 + seed) * 20 + Math.sin(t * 0.31 + seed * 2.3) * 12);
          const py = y + drift * (Math.cos(t * 0.43 + seed * 1.7) * 20 + Math.cos(t * 0.27 + seed * 3.1) * 12);
          const isWarm = order > 0.97 && (col * 7 + row * 13) % 11 === 0;
          ctx.fillStyle = `rgba(${isWarm ? warm : color},${(0.16 + order * 0.36) * strength})`;
          ctx.beginPath();
          ctx.roundRect(px - size, py - size, size * 2, size * 2, size * (1 - order * 0.65));
          ctx.fill();
        }
      }
    };

    const loop = (ms: number) => {
      draw(still.matches ? 2 : ms / 1000 + (onBlue ? 2 : 0));
      raf = visible && !still.matches ? requestAnimationFrame(loop) : 0;
    };
    const start = () => {
      cancelAnimationFrame(raf);
      // Draws right away, because a resize has just cleared the canvas.
      loop(performance.now());
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onLeave = () => {
      mouse.x = mouse.y = -999;
    };

    const themeObserver = new MutationObserver(() => {
      readTheme();
      start();
    });
    const sizeObserver = new ResizeObserver(() => {
      resize();
      start();
    });
    const viewObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });

    readTheme();
    themeObserver.observe(root, { attributes: true, attributeFilter: ["class"] });
    sizeObserver.observe(canvas);
    viewObserver.observe(canvas);
    still.addEventListener("change", start);
    addEventListener("pointermove", onMove);
    document.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      themeObserver.disconnect();
      sizeObserver.disconnect();
      viewObserver.disconnect();
      still.removeEventListener("change", start);
      removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [onBlue]);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
