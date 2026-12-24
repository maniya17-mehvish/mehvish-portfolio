"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Code2, Smartphone } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { TechOrbit3D } from "./TechOrbit3D";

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
    case "responsive":
      return <Smartphone className="h-6 w-6" />;
    default:
      return <Code2 className="h-6 w-6" />;
  }
}

export function BentoStudio() {
  const [selectedTechId, setSelectedTechId] = useState(
    PORTFOLIO_DATA.technologies[0].id
  );
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const keycapItems = [
    ...PORTFOLIO_DATA.technologies.map((t) => ({ id: t.id, name: t.name })),
    { id: "responsive", name: "Responsive" },
  ];

  return (
    <section
      id="bento"
      className="relative scroll-mt-16 overflow-hidden pt-20 pb-8"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl font-extrabold tracking-[0.06em] text-main uppercase sm:text-4xl">
            Skills &amp; Stack
          </h2>
          <p className="mt-2 flex items-center justify-center gap-2.5">
            <span className="text-xs font-bold tracking-[0.16em] text-accent uppercase">
              My
            </span>
            <span className="font-script text-2xl font-semibold text-main sm:text-3xl">
              Technical Arsenal
            </span>
          </p>
        </motion.div>

        <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-12">
          {/* Left: 3D Mechanical Keycaps Technologies */}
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
              </div>

              <div
                style={{ perspective: 900 }}
                className="mt-6 grid grid-cols-3 gap-2.5 sm:grid-cols-5 sm:gap-3"
              >
                {keycapItems.map((tech) => {
                  const active = selectedTechId === tech.id;
                  return (
                    <motion.button
                      key={tech.id}
                      type="button"
                      whileHover={{
                        y: active ? 2 : -3,
                        rotateX: 8,
                        rotateY: -5,
                      }}
                      whileTap={{ y: 4, scale: 0.98 }}
                      transition={{ type: "spring", stiffness: 380, damping: 22 }}
                      onClick={() => setSelectedTechId(tech.id)}
                      className={`group relative flex flex-col items-center justify-center gap-2 rounded-2xl border px-2.5 py-4 font-mono text-[11px] transition-all duration-150 select-none ${
                        active
                          ? "translate-y-[4px] border-accent bg-accent font-semibold text-accent-contrast shadow-[0_2px_0_0_#064E3B,0_8px_20px_-4px_rgba(16,185,129,0.45)]"
                          : "border-subtle border-t-white/40 bg-gradient-to-b from-surface to-elevated text-main shadow-[0_6px_0_0_rgba(13,122,86,0.22),0_10px_18px_-6px_rgba(0,0,0,0.12)] hover:border-accent/60 hover:shadow-[0_8px_0_0_rgba(13,122,86,0.28),0_14px_24px_-6px_rgba(13,122,86,0.18)]"
                      }`}
                    >
                      <span
                        className={`absolute right-2 top-2 h-1.5 w-1.5 rounded-full transition-all ${
                          active
                            ? "bg-white shadow-[0_0_8px_#FFFFFF]"
                            : "bg-accent/25 group-hover:bg-accent"
                        }`}
                      />
                      <TechBrandIcon id={tech.id} />
                      <span>{tech.name}</span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Balanced Bottom Architecture Summary Strip */}
            <div className="relative z-10 mt-6 grid grid-cols-3 gap-2.5 border-t border-subtle pt-5">
              <div className="rounded-xl bg-elevated p-3">
                <p className="font-mono text-[10px] text-muted uppercase">
                  Frontend
                </p>
                <p className="mt-1 text-xs font-bold text-main">
                  React &amp; Next.js
                </p>
              </div>
              <div className="rounded-xl bg-elevated p-3">
                <p className="font-mono text-[10px] text-muted uppercase">
                  Backend
                </p>
                <p className="mt-1 text-xs font-bold text-main">
                  Laravel &amp; PHP
                </p>
              </div>
              <div className="rounded-xl bg-elevated p-3">
                <p className="font-mono text-[10px] text-muted uppercase">
                  CMS &amp; UI
                </p>
                <p className="mt-1 text-xs font-bold text-accent">
                  WP &amp; Elementor
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: Interactive 3D Stack Orbit */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="flex flex-col justify-between rounded-2xl border border-subtle bg-surface p-6 shadow-xs md:col-span-5"
          >
            <div className="mb-2 flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-xs text-accent">
                <Code2 className="h-4 w-4" />
                3D Stack Orbit
              </span>
              <span className="font-mono text-[10px] text-muted uppercase">
                Interactive Sphere
              </span>
            </div>
            <TechOrbit3D
              activeTechName={
                keycapItems.find((k) => k.id === selectedTechId)?.name
              }
            />
          </motion.div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none relative z-0 -mt-5 text-center font-script text-[6.5rem] leading-none font-bold tracking-tight text-main/[0.055] select-none sm:text-[11rem]"
      >
        Skills
      </div>
    </section>
  );
}
