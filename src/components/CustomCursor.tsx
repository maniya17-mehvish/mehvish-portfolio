"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);

  const mx = useMotionValue(-100);
  const my = useMotionValue(-100);

  const rx = useSpring(mx, { stiffness: 320, damping: 28, mass: 0.45 });
  const ry = useSpring(my, { stiffness: 320, damping: 28, mass: 0.45 });

  useEffect(() => {
    const isTouch =
      window.matchMedia("(pointer: coarse)").matches ||
      "ontouchstart" in window;
    if (isTouch) return;

    const onMove = (e: MouseEvent) => {
      setEnabled(true);
      mx.set(e.clientX);
      my.set(e.clientY);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(
        "a, button, input, textarea, [role='button']"
      );
      setHovered(Boolean(interactive));
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, [mx, my]);

  if (!enabled) return null;

  return (
    <>
      {/* Precision 6px Core Dot */}
      <motion.div
        aria-hidden="true"
        style={{ x: mx, y: my, translateX: "-50%", translateY: "-50%" }}
        animate={{ scale: pressed ? 0.65 : hovered ? 0.5 : 1 }}
        transition={{ duration: 0.15 }}
        className="pointer-events-none fixed left-0 top-0 z-[9999] hidden h-1.5 w-1.5 rounded-full bg-accent lg:block"
      />

      {/* Smooth Trailing Hairline Ring */}
      <motion.div
        aria-hidden="true"
        style={{ x: rx, y: ry, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: hovered ? 44 : 28,
          height: hovered ? 44 : 28,
          scale: pressed ? 0.85 : 1,
          backgroundColor: hovered ? "var(--accent-soft)" : "transparent",
        }}
        transition={{ type: "spring", stiffness: 360, damping: 28 }}
        className="pointer-events-none fixed left-0 top-0 z-[9998] hidden rounded-full border-[1.5px] border-accent/60 lg:block"
      />
    </>
  );
}
