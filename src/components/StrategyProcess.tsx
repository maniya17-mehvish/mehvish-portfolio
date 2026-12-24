"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Target, Compass, Cpu, Gauge, ArrowRight } from "lucide-react";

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
  const current = PILLARS[activeIdx];
  const ActiveIcon = current.icon;

  return (
    <section id="strategy" className="relative overflow-hidden pt-20 pb-8">
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12 text-center">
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
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Pillar Selector */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              const isActive = idx === activeIdx;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`flex items-center justify-between rounded-2xl border p-4 text-left transition-all ${
                    isActive
                      ? "border-accent bg-surface shadow-md"
                      : "border-subtle bg-elevated/60 hover:border-accent/50"
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                        isActive
                          ? "bg-accent text-accent-contrast"
                          : "bg-surface text-accent"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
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
                      isActive ? "translate-x-0.5 text-accent" : "text-muted"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Interactive Strategy Detail Stage */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="flex h-full flex-col justify-between rounded-2xl border border-subtle bg-surface p-6 shadow-xs sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-subtle pb-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
                        <ActiveIcon className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="font-mono text-[11px] text-accent uppercase">
                          {current.subtitle}
                        </p>
                        <h3 className="text-xl font-bold text-main">
                          {current.title}
                        </h3>
                      </div>
                    </div>
                    <span className="font-mono text-2xl font-bold text-accent/25">
                      {current.step}
                    </span>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
                    {current.summary}
                  </p>
                </div>

                <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {current.metrics.map((m) => (
                    <div
                      key={m}
                      className="rounded-xl border border-subtle bg-elevated p-3.5"
                    >
                      <span className="mb-1.5 block h-1.5 w-6 rounded-full bg-accent" />
                      <p className="text-xs font-semibold leading-snug text-main">
                        {m}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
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
