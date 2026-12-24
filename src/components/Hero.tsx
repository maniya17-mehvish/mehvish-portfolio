"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
} from "framer-motion";
import {
  ArrowRight,
  Terminal,
  User,
  Code2,
  MapPin,
  Compass,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    const mouse = { x: -9999, y: -9999, active: false };
    const particles: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
    }[] = [];

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const init = () => {
      particles.length = 0;
      for (let i = 0; i < 42; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          r: Math.random() * 2 + 1.2,
        });
      }
    };

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const isDark = document.documentElement.classList.contains("dark");
      const rgb = isDark ? "16, 185, 129" : "13, 122, 86";

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (mouse.active) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 140 && dist > 1) {
            const f = (140 - dist) / 140;
            p.x -= (dx / dist) * f * 1.2;
            p.y -= (dy / dist) * f * 1.2;
          }
        }
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, 0.35)`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${rgb}, ${(1 - d / 120) * 0.18})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      rafId = requestAnimationFrame(draw);
    };

    resize();
    init();
    draw();

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [tab, setTab] = useState<"profile" | "specs" | "strategy">("profile");
  const [glare, setGlare] = useState({ x: 50, y: 50, active: false });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const leftY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const rightY = useTransform(scrollYProgress, [0, 1], [0, -50]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 200, damping: 22 });
  const sy = useSpring(my, { stiffness: 200, damping: 22 });
  const rotateX = useTransform(sy, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-10, 10]);

  const handleCardMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
    setGlare({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  const handleCardLeave = () => {
    mx.set(0);
    my.set(0);
    setGlare((g) => ({ ...g, active: false }));
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="dot-grid relative flex min-h-[94vh] items-center overflow-hidden pt-24 pb-16"
    >
      <ParticleCanvas />

      {/* Subtle Ambient Glows */}
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.08, 1], x: [0, 20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-24 top-10 h-96 w-96 rounded-full bg-accent/10 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-1 text-center font-script text-[5.5rem] font-bold tracking-tight text-main/[0.055] select-none sm:text-[10rem]"
      >
        Web Developer
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left: Kinetic Masked Entrance */}
          <motion.div style={{ y: leftY }} className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.75 }}
              className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent-soft px-3.5 py-1.5 font-mono text-xs text-accent"
            >
              <Code2 className="h-3.5 w-3.5" />
              <span>Web Developer • React, Next.js, Laravel &amp; WordPress</span>
            </motion.div>

            <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-main sm:text-5xl lg:text-6xl">
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{
                    duration: 0.8,
                    delay: 0.82,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="block"
                >
                  Building clean, fast &amp;
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{
                    duration: 0.85,
                    delay: 0.94,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="block text-accent"
                >
                  interactive web experiences.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 1.05 }}
              className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
            >
              {PORTFOLIO_DATA.profile.aboutCopy}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 1.15 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <motion.a
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-accent-contrast shadow-md transition-colors hover:bg-accent-hover"
              >
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4" />
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-subtle bg-surface px-6 py-3.5 text-sm font-semibold text-main transition-colors hover:border-accent"
              >
                <span>Contact Me</span>
              </motion.a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 1.25 }}
              className="mt-10 flex flex-wrap items-center gap-2 border-t border-subtle pt-6"
            >
              <span className="mr-2 font-mono text-[11px] text-muted">
                Quick Jump:
              </span>
              {[
                { label: "Strategy", href: "#strategy" },
                { label: "Tech Stack", href: "#bento" },
                { label: "Projects", href: "#projects" },
                { label: "Contact", href: "#contact" },
              ].map((chip) => (
                <a
                  key={chip.label}
                  href={chip.href}
                  className="rounded-lg border border-subtle bg-surface px-3 py-1 font-mono text-xs text-muted transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent"
                >
                  {chip.label}
                </a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: Commanding Full-Focus 3D Studio Portrait Stage */}
          <motion.div
            style={{ y: rightY, perspective: 1200 }}
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.88, ease: [0.16, 1, 0.3, 1] }}
            className="relative lg:col-span-6"
          >
            {/* Soft Decorative Emerald Studio Halo Behind Right Stage */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-tr from-accent/20 via-accent/5 to-transparent blur-2xl"
            />

            <motion.div
              ref={cardRef}
              onMouseMove={handleCardMove}
              onMouseLeave={handleCardLeave}
              style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
              className="relative mx-auto w-full max-w-[500px] overflow-hidden rounded-3xl border border-accent/25 bg-surface shadow-[0_32px_80px_-18px_rgba(13,122,86,0.28)] lg:ml-auto"
            >
              {/* Cursor Specular Glare */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-30 transition-opacity duration-300"
                style={{
                  opacity: glare.active ? 1 : 0,
                  background: `radial-gradient(340px circle at ${glare.x}% ${glare.y}%, rgba(255, 255, 255, 0.22), transparent 70%)`,
                }}
              />

              {/* Top Interactive Switcher Bar */}
              <div className="relative z-20 flex items-center justify-between border-b border-subtle bg-elevated/95 px-4 py-3 backdrop-blur-md">
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => setTab("profile")}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 font-mono text-xs transition-colors ${
                      tab === "profile"
                        ? "bg-accent font-semibold text-accent-contrast shadow-xs"
                        : "text-muted hover:text-main"
                    }`}
                  >
                    <User className="h-3.5 w-3.5" />
                    <span>Portrait</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTab("specs")}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 font-mono text-xs transition-colors ${
                      tab === "specs"
                        ? "bg-accent font-semibold text-accent-contrast shadow-xs"
                        : "text-muted hover:text-main"
                    }`}
                  >
                    <Terminal className="h-3.5 w-3.5" />
                    <span>Stack</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTab("strategy")}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 font-mono text-xs transition-colors ${
                      tab === "strategy"
                        ? "bg-accent font-semibold text-accent-contrast shadow-xs"
                        : "text-muted hover:text-main"
                    }`}
                  >
                    <Compass className="h-3.5 w-3.5" />
                    <span>Approach</span>
                  </button>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/12 px-2.5 py-1 font-mono text-[10px] font-semibold text-accent">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
                  Open to Work
                </span>
              </div>

              {/* Large Focal Stage Body */}
              <div className="relative h-[470px] w-full overflow-hidden bg-[#DCEFE5] sm:h-[535px]">
                {/* Always-loaded High-Resolution Studio Portrait */}
                <Image
                  src={PORTFOLIO_DATA.profile.portraitSrc}
                  alt="Mehvish Bhatti — Web Developer"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 500px"
                  className={`object-cover object-top transition-all duration-700 ${
                    tab === "profile"
                      ? "scale-100 blur-0"
                      : "scale-105 opacity-25 blur-md"
                  }`}
                />

                <AnimatePresence mode="wait">
                  {tab === "profile" ? (
                    <motion.div
                      key="profile"
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 14 }}
                      transition={{ duration: 0.3 }}
                      className="absolute inset-x-4 bottom-4 z-20 rounded-2xl border border-subtle bg-surface/90 p-4 shadow-lg backdrop-blur-md"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <h2 className="text-lg font-bold leading-tight text-main sm:text-xl">
                            Mehvish Bhatti
                          </h2>
                          <p className="font-mono text-xs font-medium text-accent">
                            Full-Stack Web Developer
                          </p>
                        </div>

                        <div className="rounded-xl border border-subtle bg-elevated px-3 py-1.5 text-right">
                          <p className="font-mono text-[9px] tracking-wider text-muted uppercase">
                            Workplace
                          </p>
                          <p className="text-xs font-bold text-main">
                            Digisink
                          </p>
                        </div>
                      </div>

                      <div className="mt-2.5 flex items-center justify-between border-t border-subtle pt-2.5 text-xs text-muted">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-accent" />
                          Lahore, Punjab, Pakistan
                        </span>
                        <span className="font-mono text-[10px] text-accent">
                          3.5+ Yrs Exp
                        </span>
                      </div>
                    </motion.div>
                  ) : tab === "specs" ? (
                    <motion.div
                      key="specs"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.25 }}
                      className="relative z-20 flex h-full flex-col justify-center bg-surface/85 p-6 backdrop-blur-md sm:p-8"
                    >
                      <p className="font-mono text-xs font-semibold tracking-wider text-accent uppercase">
                        Core Technologies
                      </p>
                      <h3 className="mt-1 text-xl font-bold text-main">
                        Production Web Stack
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
                        Modern frontend frameworks paired with reliable PHP,
                        Laravel, and custom WordPress ecosystems.
                      </p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {PORTFOLIO_DATA.technologies.map((t) => (
                          <span
                            key={t.id}
                            className="rounded-xl border border-subtle bg-elevated px-3.5 py-2 font-mono text-xs font-medium text-accent shadow-2xs"
                          >
                            {t.name}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="strategy"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.25 }}
                      className="relative z-20 flex h-full flex-col justify-center bg-surface/85 p-6 backdrop-blur-md sm:p-8"
                    >
                      <p className="font-mono text-xs font-semibold tracking-wider text-accent uppercase">
                        Product-Minded Engineering
                      </p>
                      <h3 className="mt-1 text-xl font-bold text-main">
                        How I Deliver Impact
                      </h3>
                      <div className="mt-5 space-y-3">
                        {[
                          {
                            k: "UX & Design",
                            v: "Clean hierarchy, responsive systems, and accessible flows",
                          },
                          {
                            k: "Performance",
                            v: "Fast rendering, optimized assets, and Core Web Vitals",
                          },
                          {
                            k: "Business Value",
                            v: "Built around conversion, clarity, and scalability",
                          },
                        ].map((row) => (
                          <div
                            key={row.k}
                            className="rounded-xl border border-subtle bg-elevated p-3.5"
                          >
                            <p className="font-mono text-xs font-semibold text-accent">
                              {row.k}
                            </p>
                            <p className="mt-1 text-xs text-muted">{row.v}</p>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
