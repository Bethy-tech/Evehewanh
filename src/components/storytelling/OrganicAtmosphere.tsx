"use client";

import { useEffect, useRef } from "react";
import { useApp } from "@/context/AppContext";

interface OrganicAtmosphereProps {
  scrollProgress?: number;
}

/**
 * Lightweight, mobile-friendly Canvas organic shape that gently responds to
 * scroll progress and falls back cleanly when reduced motion is active.
 */
export function OrganicAtmosphere({ scrollProgress = 0 }: OrganicAtmosphereProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef(scrollProgress);
  const { accessibility } = useApp();

  useEffect(() => {
    progressRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let time = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const drawBlob = (
      cx: number,
      cy: number,
      baseRadius: number,
      points: number,
      phase: number,
      fillStyle: CanvasGradient | string
    ) => {
      ctx.beginPath();
      for (let i = 0; i <= points; i++) {
        const angle = (i / points) * Math.PI * 2;
        const wobble =
          Math.sin(angle * 3 + phase) * 18 +
          Math.cos(angle * 2 - phase * 0.7) * 14;
        const r = baseRadius + wobble;
        const x = cx + Math.cos(angle) * r;
        const y = cy + Math.sin(angle) * r;
        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.closePath();
      ctx.fillStyle = fillStyle;
      ctx.fill();
    };

    const render = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      ctx.clearRect(0, 0, w, h);

      const p = progressRef.current;
      const phase = accessibility.reducedMotion ? 0.6 : time * 0.008 + p * 2.4;

      const grad1 = ctx.createRadialGradient(
        w * (0.62 - p * 0.14),
        h * (0.42 + p * 0.1),
        20,
        w * 0.55,
        h * 0.5,
        Math.max(w, h) * 0.45
      );
      grad1.addColorStop(0, "rgba(116, 83, 143, 0.28)");
      grad1.addColorStop(0.55, "rgba(238, 232, 245, 0.55)");
      grad1.addColorStop(1, "rgba(250, 248, 245, 0)");

      const grad2 = ctx.createRadialGradient(
        w * (0.38 + p * 0.12),
        h * (0.58 - p * 0.08),
        10,
        w * 0.42,
        h * 0.54,
        Math.max(w, h) * 0.36
      );
      grad2.addColorStop(0, "rgba(56, 35, 77, 0.18)");
      grad2.addColorStop(0.65, "rgba(116, 83, 143, 0.12)");
      grad2.addColorStop(1, "rgba(250, 248, 245, 0)");

      const baseR = Math.min(w, h) * 0.32;
      drawBlob(w * 0.62, h * 0.46, baseR, 48, phase, grad1);
      drawBlob(w * 0.42, h * 0.56, baseR * 0.78, 42, -phase * 0.85, grad2);

      // Subtle concentric rings symbolizing safe reach
      ctx.strokeStyle = "rgba(116, 83, 143, 0.15)";
      ctx.lineWidth = 1;
      for (let ring = 1; ring <= 2; ring++) {
        ctx.beginPath();
        ctx.arc(
          w * 0.54,
          h * 0.5,
          baseR * (0.72 + ring * 0.25) + Math.sin(phase + ring) * 6,
          0,
          Math.PI * 2
        );
        ctx.stroke();
      }

      if (!accessibility.reducedMotion) {
        time += 1;
        rafId = window.requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.removeEventListener("resize", resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [accessibility.reducedMotion]);

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      <div className="absolute -right-24 top-10 h-96 w-96 rounded-full bg-lavender/80 blur-3xl" />
      <div className="absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-violet/10 blur-3xl" />
      <canvas
        ref={canvasRef}
        className="h-full w-full opacity-95"
      />
    </div>
  );
}
