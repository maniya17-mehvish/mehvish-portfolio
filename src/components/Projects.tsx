"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, BookOpen, X, ArrowUpRight } from "lucide-react";
import { PORTFOLIO_DATA, ProjectPlaceholder } from "@/data/portfolio";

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
                        active ? "translate-x-0.5 -translate-y-0.5 text-accent" : "text-muted"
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

          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, clipPath: "inset(0 0 12% 0)", y: 14 }}
                animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)", y: 0 }}
                exit={{ opacity: 0, clipPath: "inset(12% 0 0 0)", y: -14 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="flex h-full flex-col justify-between rounded-2xl border border-subtle bg-surface p-6 shadow-xs sm:p-8"
              >
                <div>
                  <div className="group relative flex aspect-[16/9] flex-col justify-between overflow-hidden rounded-xl border border-subtle bg-elevated p-6">
                    <div className="flex items-center justify-between font-mono text-[11px] text-muted">
                      <span>Preview {current.index}</span>
                      <span className="text-accent">
                        Editable Screenshot Slot
                      </span>
                    </div>
                    <p className="text-xl font-bold text-main transition-transform duration-500 group-hover:translate-x-1 sm:text-2xl">
                      {current.title}
                    </p>
                    <p className="font-mono text-xs text-muted">
                      Replace in src/data/portfolio.ts
                    </p>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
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
