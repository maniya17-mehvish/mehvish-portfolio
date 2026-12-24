"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Briefcase, Code2, Layers, MapPin, Calendar } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

function TechBrandIcon({ id }: { id: string }) {
  switch (id) {
    case "react":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="2.1" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      );
    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.7">
          <circle cx="12" cy="12" r="9.5" />
          <path d="M8.5 16V8l7.5 9.5M15.5 8v4.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "javascript":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6">
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M10.5 10.5v5a1.5 1.5 0 0 1-3 0M14.5 15.5c.6.8 2.2.9 2.6-.2.4-1.2-2.6-1.4-2.4-2.8.2-1.2 1.8-1.4 2.5-.6" strokeLinecap="round" />
        </svg>
      );
    case "laravel":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
          <path d="M4 7l4-2.5L12 7v7l4-2.5 4 2.5v3.5l-8 4.5-8-4.5V7z" />
          <path d="M4 7l4 2.5L12 7M8 9.5v7l4 2.5M16 11.5v4.5l-4 2.5" />
        </svg>
      );
    case "php":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6">
          <ellipse cx="12" cy="12" rx="10" ry="6" />
          <path d="M6.5 14v-4h1.8a1.2 1.2 0 0 1 0 2.4H6.5M11.2 14v-4m0 2h2m0-2v4M15.8 14v-4h1.8a1.2 1.2 0 0 1 0 2.4h-1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "wordpress":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="12" cy="12" r="9.5" />
          <path d="M6.5 9l3.2 8 2.3-6 2.3 6 3.2-8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "elementor":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.7">
          <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
          <path d="M8 8v8M12 8h4M12 12h4M12 16h4" strokeLinecap="round" />
        </svg>
      );
    case "html5":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
          <path d="M4.5 4h15l-1.4 13.5L12 20l-6.1-2.5L4.5 4z" />
          <path d="M8.5 8.5h7l-.3 2.5h-6.4l.3 3 2.9.9 2.9-.9.2-2" strokeLinecap="round" />
        </svg>
      );
    case "css3":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
          <path d="M4.5 4h15l-1.4 13.5L12 20l-6.1-2.5L4.5 4z" />
          <path d="M8.5 8.5h7l-.5 3h-5.5m5.5 0l-.4 3-2.6.9-2.6-.9-.2-1.5" strokeLinecap="round" />
        </svg>
      );
    default:
      return <Code2 className="h-6 w-6" />;
  }
}

export function BentoStudio() {
  const [selectedTech, setSelectedTech] = useState(
    PORTFOLIO_DATA.technologies[0]
  );
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });
  const experiences = PORTFOLIO_DATA.experiences;

  return (
    <section id="bento" className="relative overflow-hidden pt-20 pb-8">
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl font-extrabold tracking-[0.06em] text-main uppercase sm:text-4xl">
            Skills &amp; Resume
          </h2>
          <p className="mt-2 flex items-center justify-center gap-2.5">
            <span className="text-xs font-bold tracking-[0.16em] text-accent uppercase">
              My
            </span>
            <span className="font-script text-2xl font-semibold text-main sm:text-3xl">
              Capabilities &amp; Experience
            </span>
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            onMouseMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              setSpot({
                x: ((e.clientX - r.left) / r.width) * 100,
                y: ((e.clientY - r.top) / r.height) * 100,
                active: true,
              });
            }}
            onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
            className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-subtle bg-surface p-6 shadow-xs md:col-span-7"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-opacity duration-300"
              style={{
                opacity: spot.active ? 1 : 0,
                background: `radial-gradient(280px circle at ${spot.x}% ${spot.y}%, rgba(16, 185, 129, 0.12), transparent 70%)`,
              }}
            />

            <div className="relative z-10">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-xs text-accent">
                  <Code2 className="h-4 w-4" />
                  Technologies
                </span>
                <span className="font-mono text-[11px] text-muted">
                  Click any skill
                </span>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-2.5 sm:grid-cols-5">
                {PORTFOLIO_DATA.technologies.map((tech) => {
                  const active = selectedTech.id === tech.id;
                  return (
                    <motion.button
                      key={tech.id}
                      type="button"
                      whileHover={{ y: -3, scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setSelectedTech(tech)}
                      className={`flex flex-col items-center justify-center gap-2 rounded-xl px-2.5 py-3 font-mono text-[11px] transition-colors ${
                        active
                          ? "bg-accent font-semibold text-accent-contrast shadow-sm"
                          : "border border-subtle bg-elevated text-main hover:border-accent"
                      }`}
                    >
                      <TechBrandIcon id={tech.id} />
                      <span>{tech.name}</span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <motion.div
              key={selectedTech.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="relative z-10 mt-6 rounded-xl border border-subtle bg-elevated p-4"
            >
              <p className="font-mono text-xs font-medium text-accent">
                {selectedTech.name} — {selectedTech.layer}
              </p>
              <p className="mt-1.5 text-sm text-muted">
                {selectedTech.description}
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            whileHover={{ y: -3 }}
            className="flex flex-col justify-between rounded-2xl border border-subtle bg-surface p-6 shadow-xs transition-shadow hover:shadow-md md:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-xs text-accent">
                  <Briefcase className="h-4 w-4" />
                  Experience
                </span>
                <span className="rounded-md bg-accent-soft px-2 py-0.5 font-mono text-[10px] font-semibold text-accent">
                  3.5+ Years
                </span>
              </div>

              <div className="mt-5 space-y-4">
                {experiences.map((item) => (
                  <div
                    key={item.id}
                    className="relative border-l-2 border-subtle pl-4 transition-colors hover:border-accent"
                  >
                    <span
                      className={`absolute -left-[5px] top-1.5 h-2 w-2 rounded-full ${
                        item.isCurrent ? "bg-accent" : "bg-muted/40"
                      }`}
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-bold text-main">
                        {item.role}
                      </h3>
                      {item.isCurrent && (
                        <span className="rounded-full bg-accent-soft px-2 py-0.5 font-mono text-[9px] font-semibold text-accent uppercase">
                          Present
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs font-medium text-accent">
                      {item.company} · {item.type}
                    </p>
                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] text-muted">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {item.period}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {item.location}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.14 }}
            className="rounded-2xl border border-subtle bg-surface p-6 shadow-xs md:col-span-12"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="inline-flex items-center gap-2 font-mono text-xs text-accent">
                <Layers className="h-4 w-4" />
                What I Build
              </span>
              <div className="flex flex-wrap gap-2">
                {[
                  "Custom Website Development",
                  "WordPress & Elementor",
                  "React.js & Next.js Apps",
                  "Laravel Platforms",
                  "Website Redesign",
                  "Responsive UI & Optimization",
                ].map((srv) => (
                  <motion.span
                    key={srv}
                    whileHover={{ y: -2 }}
                    className="rounded-lg border border-subtle bg-elevated px-3 py-1.5 text-xs font-medium text-main"
                  >
                    {srv}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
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
