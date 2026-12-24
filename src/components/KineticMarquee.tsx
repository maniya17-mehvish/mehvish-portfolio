"use client";

import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  useAnimationFrame,
  useMotionValue,
} from "framer-motion";

const ITEMS = [
  "REACT.JS",
  "NEXT.JS",
  "LARAVEL",
  "WORDPRESS",
  "ELEMENTOR",
  "UX STRATEGY",
  "PERFORMANCE",
  "FULL-STACK",
];

export function KineticMarquee() {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 3], {
    clamp: false,
  });
  const directionRef = useRef(1);

  useAnimationFrame((_, delta) => {
    let moveBy = directionRef.current * -0.05 * (delta / 16);
    const vf = velocityFactor.get();
    if (vf < 0) directionRef.current = -1;
    else if (vf > 0) directionRef.current = 1;
    moveBy += directionRef.current * moveBy * Math.min(Math.abs(vf), 3);

    let next = baseX.get() + moveBy;
    if (next <= -50) next += 50;
    if (next > 0) next -= 50;
    baseX.set(next);
  });

  const x = useTransform(baseX, (v) => `${v}%`);

  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-y border-subtle bg-elevated py-4 select-none"
    >
      <div className="flex overflow-hidden whitespace-nowrap">
        <motion.div style={{ x }} className="flex shrink-0 items-center gap-8 pr-8">
          {[...ITEMS, ...ITEMS].map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center gap-8">
              <span className="font-mono text-sm font-bold tracking-[0.22em] text-main sm:text-base">
                {item}
              </span>
              <span className="h-2 w-2 rotate-45 bg-accent" />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
