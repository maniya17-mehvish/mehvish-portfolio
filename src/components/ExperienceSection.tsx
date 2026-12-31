"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function ExperienceSection() {
  const [activeExpId, setActiveExpId] = useState(
    PORTFOLIO_DATA.experiences[0].id
  );
  const [expSpot, setExpSpot] = useState({ x: 50, y: 50, active: false });
  const experiences = PORTFOLIO_DATA.experiences;

  return (
    <section
      id="experience"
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
            Experience
          </h2>
          <p className="mt-2 flex items-center justify-center gap-2.5">
            <span className="text-xs font-bold tracking-[0.16em] text-accent uppercase">
              My
            </span>
            <span className="font-script text-2xl font-semibold text-main sm:text-3xl">
              Career Timeline
            </span>
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          onMouseMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            setExpSpot({
              x: ((e.clientX - r.left) / r.width) * 100,
              y: ((e.clientY - r.top) / r.height) * 100,
              active: true,
            });
          }}
          onMouseLeave={() => setExpSpot((s) => ({ ...s, active: false }))}
          className="relative overflow-hidden rounded-3xl border border-subtle bg-surface p-6 shadow-xs transition-shadow hover:shadow-lg sm:p-8"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: expSpot.active ? 1 : 0,
              background: `radial-gradient(320px circle at ${expSpot.x}% ${expSpot.y}%, rgba(16, 185, 129, 0.14), transparent 70%)`,
            }}
          />

          <div className="relative z-10">
            <div className="flex items-center justify-between border-b border-subtle pb-4">
              <span className="inline-flex items-center gap-2 font-mono text-xs text-accent">
                <Briefcase className="h-4 w-4" />
                Career Timeline
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/25 bg-accent-soft px-3 py-1 font-mono text-[10px] font-bold text-accent">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
                3.5+ Years
              </span>
            </div>

            <div className="relative mt-6 space-y-3.5 pl-6">
              {/* Vertical Energy Track starting cleanly from first dot */}
              <div
                aria-hidden="true"
                className="absolute bottom-6 left-[5px] top-[26px] w-[2px] rounded-full bg-gradient-to-b from-accent via-accent/40 to-transparent"
              />

              {experiences.map((item, idx) => {
                const isActive = activeExpId === item.id;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveExpId(item.id)}
                    onMouseEnter={() => setActiveExpId(item.id)}
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.99 }}
                    className={`group relative w-full rounded-2xl border p-4 text-left transition-all duration-300 sm:p-5 ${
                      isActive
                        ? "border-accent/45 bg-elevated shadow-[0_12px_28px_-10px_rgba(13,122,86,0.22)]"
                        : "border-transparent bg-transparent hover:border-subtle hover:bg-elevated/50"
                    }`}
                  >
                    <span
                      className={`absolute -left-[24px] top-6 flex h-3 w-3 items-center justify-center rounded-full border-2 transition-all ${
                        item.isCurrent
                          ? "border-accent bg-accent shadow-[0_0_10px_rgba(16,185,129,0.8)]"
                          : isActive
                            ? "border-accent bg-surface"
                            : "border-muted/40 bg-surface"
                      }`}
                    >
                      {item.isCurrent && (
                        <span className="absolute h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                      )}
                    </span>

                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono text-[10px] text-muted">
                            0{idx + 1}
                          </span>
                          <h3 className="text-base font-bold text-main">
                            {item.role}
                          </h3>
                        </div>
                        <p className="mt-0.5 text-xs font-semibold text-accent sm:text-sm">
                          {item.company} · {item.type}
                        </p>
                      </div>

                      {item.isCurrent && (
                        <span className="rounded-full bg-accent px-2.5 py-0.5 font-mono text-[9px] font-bold text-accent-contrast uppercase">
                          Present
                        </span>
                      )}
                    </div>

                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden"
                        >
                          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-subtle pt-3 font-mono text-[11px] text-muted">
                            <span className="inline-flex items-center gap-1.5">
                              <Calendar className="h-3.5 w-3.5 text-accent" />
                              {item.period}
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                              <MapPin className="h-3.5 w-3.5 text-accent" />
                              {item.location}
                            </span>
                          </div>
                          <p className="mt-2 font-mono text-[11px] font-medium text-accent">
                            Focus: {item.focus}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none relative z-0 -mt-5 text-center font-script text-[6.5rem] leading-none font-bold tracking-tight text-main/[0.055] select-none sm:text-[11rem]"
      >
        Experience
      </div>
    </section>
  );
}
