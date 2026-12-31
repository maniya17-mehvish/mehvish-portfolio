"use client";

import React from "react";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  return (
    <footer className="border-t border-subtle bg-surface/60 pt-10 pb-24 text-main">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-6 px-5 sm:flex-row sm:px-8 lg:px-12 xl:px-14 2xl:max-w-[1380px] 2xl:px-16">
        <a href="#home" aria-label="Mehvish Bhatti Home">
          <BrandLogo className="h-8 w-8" />
        </a>

        <p className="text-center font-mono text-xs text-muted">
          &copy; {new Date().getFullYear()} Mehvish Bhatti · Web Developer ·
          Lahore, Pakistan
        </p>

        <div className="flex items-center gap-4 font-mono text-xs text-muted">
          <a href="#strategy" className="transition-colors hover:text-accent">
            Strategy
          </a>
          <a href="#projects" className="transition-colors hover:text-accent">
            Portfolio
          </a>
          <a href="#contact" className="transition-colors hover:text-accent">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
