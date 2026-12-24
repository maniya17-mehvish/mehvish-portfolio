"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ExternalLink,
  BookOpen,
  X,
  ArrowUpRight,
  Globe,
  Smartphone,
  Gauge,
  Layers,
} from "lucide-react";
import { PORTFOLIO_DATA, ProjectPlaceholder } from "@/data/portfolio";

function SpatialProjectStage3D({
  project,
  onOpenCaseStudy,
}: {
  project: ProjectPlaceholder;
  onOpenCaseStudy: () => void;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [glare, setGlare] = useState({ x: 50, y: 50, active: false });

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 210, damping: 24 });
  const sy = useSpring(my, { stiffness: 210, damping: 24 });

  const rotateX = useTransform(sy, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-12, 12]);
  const floatX = useTransform(sx, [-0.5, 0.5], [-10, 10]);
  const floatY = useTransform(sy, [-0.5, 0.5], [-8, 8]);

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
    <div
      ref={stageRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onOpenCaseStudy}
      style={{ perspective: 1300 }}
      className="group relative cursor-pointer pt-2 pb-5 select-none"
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative mx-auto w-full"
      >
        {/* PLANE 0: Recessed Ambient Architectural Backdrop (Z -18px) */}
        <div
          aria-hidden="true"
          style={{ transform: "translateZ(-18px)" }}
          className="dot-grid pointer-events-none absolute -inset-2 rounded-3xl border border-accent/15 bg-accent-soft/45 opacity-80 transition-opacity duration-300 group-hover:opacity-100"
        />

        {/* PLANE 1: Main Floating Frameless Canvas */}
        <div className="relative z-10 overflow-hidden rounded-2xl border border-subtle bg-elevated shadow-[0_22px_50px_-15px_rgba(13,122,86,0.18)]">
          {/* Specular Light Glare */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
            style={{
              opacity: glare.active ? 1 : 0,
              background: `radial-gradient(280px circle at ${glare.x}% ${glare.y}%, rgba(16, 185, 129, 0.16), transparent 70%)`,
            }}
          />

          {/* Clean Minimal Window Bar */}
          <div className="flex items-center justify-between border-b border-subtle bg-surface/85 px-4 py-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-accent" />
              <span className="h-2.5 w-2.5 rounded-full bg-accent/35" />
              <span className="h-2.5 w-2.5 rounded-full bg-subtle" />
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-subtle bg-elevated px-3 py-0.5 font-mono text-[10px] text-accent">
              <Globe className="h-3 w-3" />
              <span>project-{project.index}.showcase</span>
            </div>
            <span className="font-mono text-[10px] text-muted">
              Editable Slot
            </span>
          </div>

          {/* Interactive Spatial Wireframe & Preview Body */}
          <div className="relative grid aspect-[16/9.2] grid-cols-12 gap-4 p-5 sm:p-6">
            <div className="col-span-8 flex flex-col justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-accent-soft px-2.5 py-1 font-mono text-[10px] font-semibold text-accent uppercase">
                  <Layers className="h-3 w-3" />
                  Case {project.index}
                </span>
                <h3 className="mt-3 text-lg font-extrabold leading-snug text-main sm:text-2xl">
                  {project.title}
                </h3>
                <p className="mt-1.5 font-mono text-[11px] text-muted">
                  Replace with your live screenshot in src/data/portfolio.ts
                </p>
              </div>

              {/* Abstract Clean UI Content Bars */}
              <div className="mt-4 flex items-center gap-2">
                <span className="h-2 w-16 rounded-full bg-accent/45" />
                <span className="h-2 w-10 rounded-full bg-accent/20" />
                <span className="h-2 w-6 rounded-full bg-accent/15" />
              </div>
            </div>

            {/* Right Abstract Bento UI Preview Tiles */}
            <div className="col-span-4 flex flex-col gap-2.5">
              <div className="flex-1 rounded-xl border border-accent/20 bg-surface/90 p-3 shadow-2xs transition-transform duration-500 group-hover:-translate-y-1">
                <div className="h-2 w-10 rounded-full bg-accent/50" />
                <div className="mt-2 h-1.5 w-14 rounded-full bg-muted/25" />
                <div className="mt-1.5 h-1.5 w-11 rounded-full bg-muted/20" />
              </div>
              <div className="h-14 rounded-xl border border-subtle bg-accent-soft/60 p-3 transition-transform duration-500 group-hover:translate-y-0.5">
                <div className="h-2 w-12 rounded-full bg-accent" />
              </div>
            </div>
          </div>
        </div>

        {/* PLANE 2: Floating Top-Right 3D Metric Pill (Always in front) */}
        <motion.div
          style={{
            x: floatX,
            y: floatY,
            transform: "translateZ(40px)",
          }}
          className="pointer-events-none absolute -right-3 -top-4 z-50 hidden items-center gap-2 rounded-2xl border border-accent/35 bg-surface px-3.5 py-2 shadow-[0_18px_38px_-8px_rgba(13,122,86,0.3)] sm:flex"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-accent text-accent-contrast">
            <Gauge className="h-3.5 w-3.5" />
          </span>
          <div>
            <p className="font-mono text-[9px] tracking-wider text-muted uppercase">
              Architecture
            </p>
            <p className="font-mono text-[11px] font-bold text-main">
              Fast &amp; Responsive
            </p>
          </div>
        </motion.div>

        {/* PLANE 3: Floating Bottom-Right 3D Mobile / Inspect Card (Z +78px) */}
        <motion.div
          style={{
            transform: "translateZ(78px)",
          }}
          className="pointer-events-none absolute -bottom-2 right-4 z-50 flex items-center gap-2.5 rounded-2xl border border-accent/30 bg-surface/95 px-4 py-2.5 shadow-[0_18px_38px_-10px_rgba(0,0,0,0.22)] backdrop-blur-md"
        >
          <Smartphone className="h-4 w-4 text-accent" />
          <span className="font-mono text-[11px] font-semibold text-main">
            Inspect Case Study
          </span>
          <ArrowUpRight className="h-3.5 w-3.5 text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </motion.div>
      </motion.div>
    </div>
  );
}

export function Projects() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [modalProject, setModalProject] = useState<ProjectPlaceholder | null>(
    null
  );

  const current = PORTFOLIO_DATA.projects[activeIdx];

  return (
    <section id="projects" className="relative overflow-hidden pt-20 pb-8">
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl font-extrabold tracking-[0.06em] text-main uppercase sm:text-4xl">
            Portfolio
          </h2>
          <p className="mt-2 flex items-center justify-center gap-2.5">
            <span className="text-xs font-bold tracking-[0.16em] text-accent uppercase">
              My
            </span>
            <span className="font-script text-2xl font-semibold text-main sm:text-3xl">
              Featured Cases
            </span>
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-5">
            {PORTFOLIO_DATA.projects.map((p, idx) => {
              const active = idx === activeIdx;
              return (
                <motion.button
                  key={p.id}
                  type="button"
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => setActiveIdx(idx)}
                  className={`w-full rounded-2xl border p-5 text-left transition-all ${
                    active
                      ? "border-accent bg-surface shadow-md"
                      : "border-subtle bg-elevated/60 hover:border-accent/50"
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className={active ? "text-accent" : "text-muted"}>
                      {p.index}
                    </span>
                    <ArrowUpRight
                      className={`h-4 w-4 transition-transform ${
                        active
                          ? "translate-x-0.5 -translate-y-0.5 text-accent"
                          : "text-muted"
                      }`}
                    />
                  </div>
                  <h3 className="mt-2 text-base font-bold text-main">
                    {p.title}
                  </h3>
                  <p className="mt-1 text-xs text-muted">{p.category}</p>
                </motion.button>
              );
            })}
          </div>

          <div style={{ perspective: 1200 }} className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -16, scale: 0.98 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="flex h-full flex-col justify-between rounded-2xl border border-subtle bg-surface p-6 shadow-xs sm:p-8"
              >
                <div>
                  {/* 3D Spatial Floating Multi-Layer UI Deck */}
                  <SpatialProjectStage3D
                    project={current}
                    onOpenCaseStudy={() => setModalProject(current)}
                  />

                  <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                    {current.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {current.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-subtle bg-elevated px-3 py-1 font-mono text-xs text-accent"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3 border-t border-subtle pt-5">
                  <motion.a
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    href={current.liveUrl}
                    className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-xs font-semibold text-accent-contrast transition-colors hover:bg-accent-hover"
                  >
                    <span>Live Project</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </motion.a>
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    type="button"
                    onClick={() => setModalProject(current)}
                    className="inline-flex items-center gap-2 rounded-xl border border-subtle bg-elevated px-5 py-2.5 text-xs font-semibold text-main transition-colors hover:border-accent"
                  >
                    <BookOpen className="h-3.5 w-3.5 text-accent" />
                    <span>Case Study</span>
                  </motion.button>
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
        Portfolio
      </div>

      <AnimatePresence>
        {modalProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            onClick={() => setModalProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl rounded-2xl border border-subtle bg-surface p-6 text-main shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setModalProject(null)}
                aria-label="Close"
                className="absolute right-4 top-4 rounded-lg border border-subtle p-2 text-muted hover:text-main"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="font-mono text-xs text-accent">
                Case Study {modalProject.index} • Placeholder
              </p>
              <h3 className="mt-2 pr-8 text-xl font-bold">
                {modalProject.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {modalProject.caseStudySummary}
              </p>
              <ul className="mt-5 space-y-1.5 border-t border-subtle pt-4 font-mono text-xs text-muted">
                {modalProject.deliverables.map((d) => (
                  <li key={d}>• {d}</li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
