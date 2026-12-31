"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { Target, Compass, Cpu, Gauge, ArrowRight } from "lucide-react";
import { EmeraldPrism3D } from "./EmeraldPrism3D";

const PILLARS = [
  {
    id: "business",
    step: "01",
    title: "Business Objectives",
    subtitle: "Alignment Before Code",
    icon: Target,
    summary:
      "Every technical decision starts with the business outcome—whether that means higher lead conversion, clearer product positioning, or effortless content management.",
    metrics: [
      "Conversion-focused user journeys",
      "Clear value-proposition hierarchy",
      "Scalable CMS & editorial workflows",
    ],
  },
  {
    id: "ux",
    step: "02",
    title: "UX & Design Systems",
    subtitle: "Intentional Interfaces",
    icon: Compass,
    summary:
      "Designing structured layouts, accessible contrast, and responsive typography systems that feel effortless across desktop, tablet, and mobile.",
    metrics: [
      "Mobile-first responsive grids",
      "Accessible keyboard & ARIA flows",
      "Purposeful micro-interactions",
    ],
  },
  {
    id: "engineering",
    step: "03",
    title: "Full-Stack Engineering",
    subtitle: "Maintainable Architecture",
    icon: Cpu,
    summary:
      "Building modular frontends in React.js and Next.js alongside structured Laravel, PHP, and custom WordPress / Elementor backends.",
    metrics: [
      "Clean, reusable component trees",
      "Structured API & database logic",
      "Custom WordPress & Elementor builds",
    ],
  },
  {
    id: "performance",
    step: "04",
    title: "Performance & SEO",
    subtitle: "Speed as a Feature",
    icon: Gauge,
    summary:
      "Optimizing asset loading, semantic HTML5, rendering pipelines, and Core Web Vitals so every site loads fast and ranks cleanly.",
    metrics: [
      "Static & edge-ready Next.js builds",
      "Optimized images & zero layout shift",
      "Semantic SEO-ready markup",
    ],
  },
];

export function StrategyProcess() {
  const [activeIdx, setActiveIdx] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const [glare, setGlare] = useState({ x: 50, y: 50, active: false });

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 220, damping: 24 });
  const sy = useSpring(my, { stiffness: 220, damping: 24 });

  const rotateX = useTransform(sy, [-0.5, 0.5], [7, -7]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-8, 8]);

  const current = PILLARS[activeIdx];
  const ActiveIcon = current.icon;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
    setGlare({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
    setGlare((g) => ({ ...g, active: false }));
  };

  return (
    <section
      id="strategy"
      className="relative scroll-mt-16 overflow-hidden pt-24 pb-8"
    >
      <div className="pointer-events-none absolute -right-28 -top-10 z-0 hidden lg:block">
        <EmeraldPrism3D size={520} />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 xl:px-14 2xl:max-w-[1380px] 2xl:px-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl font-extrabold tracking-[0.06em] text-main uppercase sm:text-4xl">
            Digital Strategy
          </h2>
          <p className="mt-2 flex items-center justify-center gap-2.5">
            <span className="text-xs font-bold tracking-[0.16em] text-accent uppercase">
              My
            </span>
            <span className="font-script text-2xl font-semibold text-main sm:text-3xl">
              Delivery Process
            </span>
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Interactive Phase Rail */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              const isActive = idx === activeIdx;
              return (
                <motion.button
                  key={pillar.id}
                  type="button"
                  whileHover={{ x: 5 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  className={`relative flex items-center justify-between overflow-hidden rounded-2xl border p-4 text-left transition-all ${
                    isActive
                      ? "border-accent bg-surface shadow-[0_14px_34px_-12px_rgba(13,122,86,0.28)]"
                      : "border-subtle bg-elevated/60 hover:border-accent/50"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="strategy-active-bar"
                      className="absolute bottom-2 left-0 top-2 w-1 rounded-r-full bg-accent"
                    />
                  )}

                  <div className="flex items-center gap-3.5 pl-1">
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-all duration-300 ${
                        isActive
                          ? "scale-105 bg-accent text-accent-contrast shadow-md"
                          : "bg-surface text-accent"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <span className="font-mono text-[10px] text-muted uppercase">
                        Phase {pillar.step}
                      </span>
                      <h3 className="text-sm font-bold text-main sm:text-base">
                        {pillar.title}
                      </h3>
                    </div>
                  </div>
                  <ArrowRight
                    className={`h-4 w-4 transition-transform ${
                      isActive ? "translate-x-1 text-accent" : "text-muted"
                    }`}
                  />
                </motion.button>
              );
            })}
          </div>

          {/* Right 3D Interactive Strategy Stage */}
          <div style={{ perspective: 1200 }} className="lg:col-span-7">
            <motion.div
              ref={stageRef}
              onMouseMove={handleMove}
              onMouseLeave={handleLeave}
              style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
              className="relative h-full overflow-hidden rounded-3xl border border-subtle bg-surface p-6 shadow-[0_24px_60px_-18px_rgba(13,122,86,0.2)] sm:p-8"
            >
              {/* Cursor Specular Glare */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
                style={{
                  opacity: glare.active ? 1 : 0,
                  background: `radial-gradient(280px circle at ${glare.x}% ${glare.y}%, rgba(16, 185, 129, 0.14), transparent 70%)`,
                }}
              />

              {/* Top Animated Pipeline Progress Bar */}
              <div className="relative z-10 mb-6 flex items-center gap-3">
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-elevated">
                  <motion.div
                    animate={{ width: `${((activeIdx + 1) / PILLARS.length) * 100}%` }}
                    transition={{ type: "spring", stiffness: 260, damping: 26 }}
                    className="h-full rounded-full bg-accent"
                  />
                </div>
                <span className="font-mono text-[11px] font-semibold text-accent">
                  {current.step} / 0{PILLARS.length}
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                  style={{ transformStyle: "preserve-3d" }}
                  className="relative z-10 flex h-[calc(100%-2.5rem)] flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-subtle pb-4">
                      <div className="flex items-center gap-3.5">
                        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent text-accent-contrast shadow-md">
                          <ActiveIcon className="h-5 w-5" />
                        </span>
                        <div>
                          <p className="font-mono text-[11px] font-semibold text-accent uppercase">
                            {current.subtitle}
                          </p>
                          <h3 className="text-xl font-bold text-main sm:text-2xl">
                            {current.title}
                          </h3>
                        </div>
                      </div>
                      <span className="font-mono text-4xl font-extrabold text-accent/15 select-none">
                        {current.step}
                      </span>
                    </div>

                    <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
                      {current.summary}
                    </p>
                  </div>

                  {/* Floating Z-Depth Deliverables */}
                  <div
                    style={{ transform: "translateZ(24px)" }}
                    className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3"
                  >
                    {current.metrics.map((m, mIdx) => (
                      <motion.div
                        key={m}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: mIdx * 0.06 }}
                        whileHover={{ y: -3 }}
                        className="rounded-2xl border border-subtle bg-elevated p-4 shadow-2xs transition-colors hover:border-accent/50"
                      >
                        <motion.span
                          initial={{ width: 0 }}
                          animate={{ width: 24 }}
                          transition={{ duration: 0.4, delay: 0.1 + mIdx * 0.08 }}
                          className="mb-2 block h-1 rounded-full bg-accent"
                        />
                        <p className="text-xs font-semibold leading-snug text-main">
                          {m}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none relative z-0 -mt-5 text-center font-script text-[6.5rem] leading-none font-bold tracking-tight text-main/[0.055] select-none sm:text-[11rem]"
      >
        Strategy
      </div>
    </section>
  );
}
