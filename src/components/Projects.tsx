"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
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
  Monitor,
  Gauge,
  Layers,
  CheckCircle2,
} from "lucide-react";
import { PORTFOLIO_DATA, ProjectPlaceholder } from "@/data/portfolio";
import { MagneticButton } from "./MagneticButton";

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
              <span>
                {project.domainLabel ?? `project-${project.index}.showcase`}
              </span>
            </div>
            <span className="font-mono text-[10px] text-muted">
              {project.isPlaceholder ? "Editable Slot" : "Featured Case"}
            </span>
          </div>

          {/* Interactive Spatial Preview Body */}
          {project.image ? (
            <div className="relative aspect-[16/9.2] w-full overflow-hidden bg-surface">
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
          ) : (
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
          )}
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

  useEffect(() => {
    if (!modalProject) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [modalProject]);

  const current = PORTFOLIO_DATA.projects[activeIdx];

  return (
    <section
      id="projects"
      className="relative scroll-mt-16 overflow-hidden pt-20 pb-8"
    >
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 xl:px-14 2xl:max-w-[1380px] 2xl:px-16">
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
                  <MagneticButton
                    href={current.liveUrl}
                    target={
                      current.liveUrl.startsWith("http") ? "_blank" : undefined
                    }
                    rel={
                      current.liveUrl.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-xs font-semibold text-accent-contrast shadow-sm transition-all hover:bg-accent-hover hover:shadow-[0_10px_24px_-6px_rgba(13,122,86,0.4)]"
                  >
                    <span>Live Project</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </MagneticButton>
                  <MagneticButton
                    type="button"
                    onClick={() => setModalProject(current)}
                    className="inline-flex items-center gap-2 rounded-xl border border-subtle bg-elevated px-5 py-2.5 text-xs font-semibold text-main transition-all hover:border-accent"
                  >
                    <BookOpen className="h-3.5 w-3.5 text-accent" />
                    <span>Case Study</span>
                  </MagneticButton>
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
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] flex justify-end bg-black/55 backdrop-blur-sm"
            onClick={() => setModalProject(null)}
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              aria-label="Project Case Study Drawer"
              className="relative flex h-full w-full max-w-2xl flex-col overflow-y-auto overscroll-contain border-l border-subtle bg-surface text-main shadow-2xl"
            >
              {/* Drawer Header */}
              <div className="sticky top-0 z-20 flex items-start justify-between gap-4 border-b border-subtle bg-surface/95 px-6 py-5 backdrop-blur-md sm:px-8">
                <div>
                  <p className="font-mono text-[11px] tracking-wider text-accent uppercase">
                    Case Study {modalProject.index}
                    {modalProject.isPlaceholder ? " • Editable Slot" : ""}
                  </p>
                  <h3 className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">
                    {modalProject.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-muted">
                    {modalProject.category}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setModalProject(null)}
                  aria-label="Close case study drawer"
                  className="rounded-xl border border-subtle bg-elevated p-2 text-muted transition-colors hover:border-accent hover:text-main"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 space-y-6 p-6 sm:p-8">
                {/* Desktop Preview */}
                <div className="rounded-2xl border border-subtle bg-elevated/60 p-4 sm:p-5">
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-wider text-muted uppercase">
                      <Monitor className="h-3.5 w-3.5 text-accent" />
                      Desktop Preview
                    </span>
                    <span className="rounded-md border border-subtle bg-surface px-2.5 py-1 font-mono text-[10px] text-accent">
                      1440px
                    </span>
                  </div>

                  {/* Desktop Browser Frame */}
                  <div className="overflow-hidden rounded-xl border border-subtle bg-surface shadow-lg">
                    {/* Browser Chrome */}
                    <div className="flex items-center justify-between border-b border-subtle bg-elevated px-3.5 py-2.5">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-accent" />
                        <span className="h-2 w-2 rounded-full bg-accent/45" />
                        <span className="h-2 w-2 rounded-full bg-main/15" />
                      </div>
                      <span className="rounded-md border border-subtle bg-surface px-2.5 py-0.5 font-mono text-[10px] text-accent">
                        {modalProject.domainLabel ??
                          `project-${modalProject.index}.showcase`}
                      </span>
                      <span className="font-mono text-[10px] text-muted">
                        Desktop
                      </span>
                    </div>

                    {/* Desktop Content Preview */}
                    {modalProject.image ? (
                      <div className="bg-surface">
                        <div className="relative aspect-[16/9] w-full overflow-hidden">
                          <Image
                            src={modalProject.image}
                            alt={modalProject.title}
                            fill
                            sizes="(max-width: 768px) 90vw, 560px"
                            className="object-cover object-center"
                          />
                        </div>
                        <div className="border-t border-subtle p-3.5 sm:p-4">
                          <h4 className="text-xs font-bold text-main sm:text-sm">
                            {modalProject.title}
                          </h4>
                          <p className="mt-1 text-[11px] text-muted">
                            {modalProject.category}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="p-4 sm:p-5">
                        <div className="grid grid-cols-12 items-center gap-4">
                          <div className="col-span-7 space-y-2.5">
                            <span className="inline-flex items-center gap-1.5 rounded-md bg-accent/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-accent">
                              <Layers className="h-3 w-3" />
                              CASE {modalProject.index}
                            </span>
                            <h4 className="text-base font-bold text-main">
                              {modalProject.title}
                            </h4>
                            <p className="text-[11px] leading-relaxed text-muted">
                              {modalProject.description}
                            </p>
                          </div>

                          <div className="col-span-5 rounded-xl border border-subtle bg-elevated p-3">
                            <div className="space-y-2">
                              <div className="h-2 w-12 rounded-full bg-accent/60" />
                              <div className="h-2 w-full rounded-full bg-main/10" />
                              <div className="h-2 w-4/5 rounded-full bg-main/10" />
                            </div>
                            <div className="mt-3 flex flex-wrap gap-1.5">
                              {modalProject.technologies.slice(0, 3).map((t) => (
                                <span
                                  key={t}
                                  className="rounded border border-subtle bg-surface px-1.5 py-0.5 font-mono text-[9px] text-accent"
                                >
                                  {t}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Problem & Overview */}
                <div>
                  <h4 className="font-mono text-xs font-semibold tracking-wider text-accent uppercase">
                    Overview &amp; Problem Statement
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {modalProject.caseStudySummary}
                  </p>
                </div>

                {/* Architecture & Stack */}
                <div>
                  <h4 className="font-mono text-xs font-semibold tracking-wider text-accent uppercase">
                    Architecture &amp; Stack
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {modalProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-subtle bg-elevated px-3 py-1 font-mono text-xs text-main"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Highlights */}
                <div>
                  <h4 className="font-mono text-xs font-semibold tracking-wider text-accent uppercase">
                    Highlights
                  </h4>
                  <ul className="mt-2.5 space-y-2">
                    {modalProject.deliverables.map((d) => (
                      <li
                        key={d}
                        className="flex items-start gap-2.5 rounded-xl border border-subtle bg-elevated/50 px-3.5 py-2.5 text-xs text-main"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Project Metrics */}
                {modalProject.metrics && modalProject.metrics.length > 0 && (
                  <div className="rounded-2xl border border-subtle bg-elevated/40 p-4 sm:p-5">
                    <h4 className="font-mono text-xs font-semibold tracking-wider text-accent uppercase">
                      Project Metrics
                    </h4>
                    <div className="mt-3 divide-y divide-subtle">
                      {modalProject.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="flex flex-col justify-between gap-1 py-2.5 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:gap-4"
                        >
                          <span className="text-xs text-muted">{m.label}</span>
                          <span className="text-xs font-semibold text-main sm:text-right">
                            {m.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Drawer Footer */}
              <div className="sticky bottom-0 flex items-center justify-between border-t border-subtle bg-surface/95 px-6 py-4 backdrop-blur-md sm:px-8">
                <span className="font-mono text-[11px] text-muted">
                  {modalProject.domainLabel ?? "Case Study"}
                </span>
                <MagneticButton
                  href={modalProject.liveUrl}
                  target={
                    modalProject.liveUrl.startsWith("http")
                      ? "_blank"
                      : undefined
                  }
                  rel={
                    modalProject.liveUrl.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-xs font-semibold text-accent-contrast transition-all hover:bg-accent-hover"
                >
                  <span>Live Project</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </MagneticButton>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
