"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { UserRound } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

type TestimonialItem = (typeof PORTFOLIO_DATA.testimonials)[number];

function TestimonialCard3D({
  item,
  idx,
  isActive,
  onSelect,
}: {
  item: TestimonialItem;
  idx: number;
  isActive: boolean;
  onSelect: () => void;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const [glare, setGlare] = useState({ x: 50, y: 50, active: false });

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 240, damping: 22 });
  const sy = useSpring(my, { stiffness: 240, damping: 22 });

  const rotateX = useTransform(sy, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-10, 10]);

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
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

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
    setGlare((g) => ({ ...g, active: false }));
  };

  return (
    <div style={{ perspective: 1000 }}>
      <motion.article
        ref={cardRef}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, delay: idx * 0.08 }}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        onClick={onSelect}
        className={`group relative flex h-full cursor-pointer flex-col justify-between rounded-3xl border bg-surface p-6 shadow-xs transition-colors duration-300 ${
          isActive
            ? "border-accent shadow-[0_24px_55px_-15px_rgba(13,122,86,0.24)]"
            : "border-subtle hover:border-accent/50"
        }`}
      >
        {/* 3D Specular Light Glare */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-3xl transition-opacity duration-300"
          style={{
            opacity: glare.active ? 1 : 0,
            background: `radial-gradient(240px circle at ${glare.x}% ${glare.y}%, rgba(16, 185, 129, 0.14), transparent 70%)`,
          }}
        />

        <div style={{ transformStyle: "preserve-3d" }}>
          {/* Top Visual Frame with Cutout Quote Notch */}
          <div
            style={{ transform: "translateZ(18px)" }}
            className="relative mb-6 h-44 w-full overflow-hidden rounded-2xl bg-elevated shadow-inner"
          >
            {/* Cutout Corner Quote Notch */}
            <div className="absolute left-0 top-0 z-10 flex h-14 w-16 items-center justify-center rounded-br-2xl bg-surface shadow-xs">
              <svg
                viewBox="0 0 32 24"
                className="h-6 w-7 text-accent"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                aria-hidden="true"
              >
                <path d="M12 6a5 5 0 1 0-5 5c0 3.5-2 6-5 7M28 6a5 5 0 1 0-5 5c0 3.5-2 6-5 7" />
              </svg>
            </div>

            {/* Client Photo or Editable Placeholder */}
            {item.image ? (
              <Image
                src={item.image}
                alt={item.name}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover object-[50%_22%] transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 pt-4 text-muted">
                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-subtle bg-surface text-accent shadow-sm transition-transform duration-300 group-hover:scale-110">
                  <UserRound className="h-7 w-7" />
                </div>
                <span className="font-mono text-[10px] tracking-wider uppercase">
                  Client Photo {item.initials} (Editable)
                </span>
              </div>
            )}
          </div>

          {/* Quote Text */}
          <p
            style={{ transform: "translateZ(12px)" }}
            className="text-sm leading-relaxed text-muted"
          >
            {item.quote}
          </p>
        </div>

        {/* Bottom Author & 4x4 Dot Matrix lifted in Z-space */}
        <div
          style={{ transform: "translateZ(26px)" }}
          className="mt-8 flex items-end justify-between gap-4 pt-4"
        >
          <div>
            <h3 className="text-base font-bold text-main">{item.name}</h3>
            <p className="mt-0.5 text-xs text-muted">{item.role}</p>
          </div>

          {/* 4x4 Hollow Circle Dot Grid */}
          <div
            aria-hidden="true"
            className="grid grid-cols-4 gap-1.5 opacity-65 transition-opacity group-hover:opacity-100"
          >
            {Array.from({ length: 16 }).map((_, dotIdx) => (
              <span
                key={dotIdx}
                className="h-1.5 w-1.5 rounded-full border border-main/50"
              />
            ))}
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export function Testimonials() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden py-24 sm:py-28"
    >
      {/* Subtle Giant Background Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-2 text-center font-script text-[7rem] font-bold tracking-tight text-main/[0.045] select-none sm:text-[12rem]"
      >
        Reviews
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 xl:px-14 2xl:max-w-[1380px] 2xl:px-16">
        {/* Centered Reference-Style Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="mb-14 text-center"
        >
          <h2 className="text-3xl font-extrabold tracking-[0.06em] text-main uppercase sm:text-4xl">
            Testimonials
          </h2>
          <p className="mt-2 flex items-center justify-center gap-2.5">
            <span className="text-xs font-bold tracking-[0.16em] text-accent uppercase">
              What
            </span>
            <span className="font-script text-2xl font-semibold text-main sm:text-3xl">
              Customers Say
            </span>
          </p>
        </motion.div>

        {/* 3-Column 3D Depth Card Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {PORTFOLIO_DATA.testimonials.map((item, idx) => (
            <TestimonialCard3D
              key={item.id}
              item={item}
              idx={idx}
              isActive={idx === activeIdx}
              onSelect={() => setActiveIdx(idx)}
            />
          ))}
        </div>

        {/* Connected Carousel Indicator Dots */}
        <div className="mt-12 flex items-center justify-center">
          <div className="relative flex items-center gap-4">
            <span
              aria-hidden="true"
              className="absolute left-1 right-1 top-1/2 -z-10 h-[1.5px] -translate-y-1/2 bg-main/25"
            />
            {PORTFOLIO_DATA.testimonials.map((item, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-label={`Select testimonial ${idx + 1}`}
                  className={`rounded-full border-2 transition-all ${
                    active
                      ? "h-3.5 w-3.5 border-main bg-accent"
                      : "h-2.5 w-2.5 border-main bg-page hover:scale-110"
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
