"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const COLUMNS = [0, 1, 2, 3, 4];

export function Preloader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      const id = requestAnimationFrame(() => setVisible(false));
      return () => cancelAnimationFrame(id);
    }

    const start = performance.now();
    const duration = 1100;
    let raf = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Smooth easeOutQuart progression
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setVisible(false), 180);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <div
          className="pointer-events-auto fixed inset-0 z-[10000] overflow-hidden"
          aria-hidden="true"
        >
          {/* 5-Column Staggered Architectural Curtains */}
          <div className="absolute inset-0 grid grid-cols-5">
            {COLUMNS.map((col) => (
              <motion.div
                key={col}
                initial={{ y: "0%" }}
                exit={{
                  y: "-100%",
                  transition: {
                    duration: 0.7,
                    delay: col * 0.055,
                    ease: [0.76, 0, 0.24, 1],
                  },
                }}
                className="h-full border-r border-subtle/60 bg-page last:border-r-0"
              />
            ))}
          </div>

          {/* Foreground Kinetic Typography & Telemetry */}
          <motion.div
            initial={{ opacity: 1 }}
            exit={{
              opacity: 0,
              y: -16,
              transition: { duration: 0.28, ease: "easeIn" },
            }}
            className="relative z-10 flex h-full w-full flex-col justify-between p-6 text-main sm:p-10"
          >
            {/* Top Telemetry Hairline */}
            <div className="flex items-center justify-between border-b border-subtle pb-4 font-mono text-[11px] tracking-widest text-muted uppercase">
              <span>Portfolio // 2026</span>
              <span className="hidden sm:inline">31.5204° N, 74.3587° E</span>
              <span>Lahore, PK</span>
            </div>

            {/* Center Liquid Ink-Fill Typography */}
            <div className="mx-auto flex w-full max-w-4xl flex-col items-center justify-center">
              <div className="relative select-none text-center">
                {/* Base Ghost Text */}
                <p className="text-4xl font-extrabold tracking-tighter text-main/12 sm:text-6xl md:text-7xl">
                  MEHVISH BHATTI
                </p>

                {/* Masked Fill Text */}
                <p
                  style={{
                    clipPath: `inset(0 ${100 - progress}% 0 0)`,
                  }}
                  className="absolute inset-0 text-4xl font-extrabold tracking-tighter text-accent sm:text-6xl md:text-7xl"
                >
                  MEHVISH BHATTI
                </p>
              </div>

              <div className="mt-4 flex items-center gap-3 font-mono text-xs text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                <span>Web Developer · Full-Stack &amp; UX Strategy</span>
              </div>
            </div>

            {/* Bottom Precision Counter */}
            <div className="flex items-end justify-between border-t border-subtle pt-4">
              <span className="font-mono text-[11px] tracking-widest text-muted uppercase">
                Preparing Digital Studio
              </span>
              <span className="font-mono text-4xl font-bold tabular-nums tracking-tighter text-main sm:text-5xl">
                {String(progress).padStart(3, "0")}
                <span className="text-accent">%</span>
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
