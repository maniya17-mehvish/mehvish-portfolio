"use client";

import React, { useEffect, useRef } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

const EXTRA_TAGS = [
  "Tailwind CSS",
  "GSAP",
  "Framer Motion",
  "REST APIs",
  "MySQL",
  "Git",
  "Responsive UI",
  "SEO",
  "Figma to Code",
  "Performance",
  "Accessibility",
];

interface TechOrbit3DProps {
  activeTechName?: string;
}

/**
 * Interactive 3D Fibonacci-sphere tech orbit.
 * Clicking a keycap on the left smoothly rotates that tag to the front (+Z) center.
 * Drag to spin freely; hover to slow down.
 */
export function TechOrbit3D({ activeTechName }: TechOrbit3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const focusTargetRef = useRef<{
    rotX: number;
    rotY: number;
    until: number;
  } | null>(null);
  const currentRotRef = useRef({ rotX: 0.35, rotY: 0 });

  const tags = [
    ...PORTFOLIO_DATA.technologies.map((t) => ({ label: t.name, core: true })),
    ...EXTRA_TAGS.map((label) => ({ label, core: false })),
  ];

  const n = tags.length;
  const golden = Math.PI * (3 - Math.sqrt(5));
  const pointsRef = useRef(
    Array.from({ length: n }, (_, i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = golden * i;
      return { x: Math.cos(theta) * r, y, z: Math.sin(theta) * r };
    })
  );

  const normalizedActive =
    activeTechName === "Responsive" ? "Responsive UI" : activeTechName;

  // Whenever user clicks a keycap on the left, compute target rotation to bring it front-and-center
  useEffect(() => {
    if (!normalizedActive) return;
    const idx = tags.findIndex(
      (t) => t.label.toLowerCase() === normalizedActive.toLowerCase()
    );
    if (idx === -1) return;

    const p = pointsRef.current[idx];
    const targetY = -Math.atan2(p.x, p.z);
    const z1 = Math.hypot(p.x, p.z);
    const targetX = Math.atan2(p.y, z1);

    // Shortest angular delta for rotY
    const curY = currentRotRef.current.rotY;
    const twoPi = Math.PI * 2;
    let deltaY = ((targetY - curY) % twoPi + twoPi) % twoPi;
    if (deltaY > Math.PI) deltaY -= twoPi;

    focusTargetRef.current = {
      rotX: targetX,
      rotY: curY + deltaY,
      until: performance.now() + 2200,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [normalizedActive]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const points = pointsRef.current;
    let rotX = currentRotRef.current.rotX;
    let rotY = currentRotRef.current.rotY;
    let velX = 0.0012;
    let velY = 0.0045;
    let dragging = false;
    let hovering = false;
    let lastX = 0;
    let lastY = 0;
    let rafId = 0;

    const onDown = (e: PointerEvent) => {
      dragging = true;
      focusTargetRef.current = null;
      lastX = e.clientX;
      lastY = e.clientY;
      container.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      velY = dx * 0.0035;
      velX = dy * 0.0035;
    };
    const onUp = () => {
      dragging = false;
    };
    const onEnter = () => {
      hovering = true;
    };
    const onLeave = () => {
      hovering = false;
      dragging = false;
    };

    const render = () => {
      const rect = container.getBoundingClientRect();
      const radius = Math.min(rect.width, rect.height) * 0.4;
      const now = performance.now();

      if (!dragging && focusTargetRef.current && now < focusTargetRef.current.until) {
        const ft = focusTargetRef.current;
        rotX += (ft.rotX - rotX) * 0.11;
        rotY += (ft.rotY - rotY) * 0.11;
        velX = 0;
        velY = 0;
      } else {
        if (focusTargetRef.current && now >= focusTargetRef.current.until) {
          focusTargetRef.current = null;
        }
        if (!dragging) {
          const targetY = hovering ? 0.0015 : 0.0045;
          const targetX = hovering ? 0.0004 : 0.0012;
          velY += (targetY - velY) * 0.03;
          velX += (targetX - velX) * 0.03;
        }
        rotY += velY;
        rotX += velX;
      }

      currentRotRef.current.rotX = rotX;
      currentRotRef.current.rotY = rotY;

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      points.forEach((p, i) => {
        const el = itemRefs.current[i];
        if (!el) return;
        const x1 = p.x * cosY + p.z * sinY;
        const z1 = -p.x * sinY + p.z * cosY;
        const y1 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;

        const depth = (z2 + 1) / 2; // 0 back -> 1 front
        const isFocused =
          normalizedActive &&
          tags[i].label.toLowerCase() === normalizedActive.toLowerCase();

        const scale = (0.62 + depth * 0.6) * (isFocused ? 1.15 : 1);
        const opacity = isFocused ? 1 : 0.22 + depth * 0.78;
        const blur = isFocused ? 0 : (1 - depth) * 2.2;

        el.style.transform = `translate(-50%, -50%) translate3d(${(
          x1 * radius
        ).toFixed(1)}px, ${(y1 * radius).toFixed(1)}px, 0) scale(${scale.toFixed(
          3
        )})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.filter = blur > 0.25 ? `blur(${blur.toFixed(2)}px)` : "none";
        el.style.zIndex = String(isFocused ? 120 : Math.round(depth * 100));
      });

      if (!reduced) rafId = requestAnimationFrame(render);
    };

    render();

    container.addEventListener("pointerdown", onDown);
    container.addEventListener("pointermove", onMove);
    container.addEventListener("pointerup", onUp);
    container.addEventListener("pointerenter", onEnter);
    container.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(rafId);
      container.removeEventListener("pointerdown", onDown);
      container.removeEventListener("pointermove", onMove);
      container.removeEventListener("pointerup", onUp);
      container.removeEventListener("pointerenter", onEnter);
      container.removeEventListener("pointerleave", onLeave);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [normalizedActive]);

  return (
    <div
      ref={containerRef}
      className="relative h-[280px] w-full cursor-grab touch-none overflow-hidden select-none active:cursor-grabbing sm:h-[360px]"
    >
      {/* Orbit rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[78%] w-[78%] max-w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-accent/20"
        style={{ aspectRatio: "1 / 1", height: "auto" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/15 blur-3xl"
      />

      {/* Core nucleus */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 z-[50] flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl border border-accent/30 bg-surface/90 shadow-[0_10px_30px_-8px_rgba(13,122,86,0.35)] backdrop-blur-md">
        <span className="font-mono text-sm font-bold text-accent">&lt;/&gt;</span>
      </div>

      {tags.map((tag, i) => {
        const isFocused =
          normalizedActive &&
          tag.label.toLowerCase() === normalizedActive.toLowerCase();
        return (
          <span
            key={tag.label}
            ref={(el) => {
              itemRefs.current[i] = el;
            }}
            className={`absolute left-1/2 top-1/2 whitespace-nowrap rounded-full border px-3 py-1.5 font-mono text-[11px] font-semibold transition-shadow will-change-transform ${
              isFocused
                ? "border-white bg-accent text-accent-contrast ring-4 ring-accent/30 shadow-[0_10px_28px_rgba(16,185,129,0.6)]"
                : tag.core
                  ? "border-accent/40 bg-accent text-accent-contrast shadow-[0_6px_18px_-6px_rgba(13,122,86,0.55)]"
                  : "border-subtle bg-surface text-main shadow-xs"
            }`}
          >
            {tag.label}
          </span>
        );
      })}

      <p className="pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 font-mono text-[10px] tracking-widest text-muted uppercase">
        Drag to rotate
      </p>
    </div>
  );
}
