"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Home,
  LayoutGrid,
  FolderGit2,
  Mail,
  Sun,
  Moon,
  ArrowUp,
  MessageCircle,
  Plus,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { BrandLogo } from "./BrandLogo";

const DOCK_ITEMS = [
  { label: "Home", href: "#home", icon: Home },
  { label: "Studio", href: "#bento", icon: LayoutGrid },
  { label: "Projects", href: "#projects", icon: FolderGit2 },
  { label: "Contact", href: "#contact", icon: Mail },
];

export function Navbar() {
  const [timeStr, setTimeStr] = useState("");
  const [isDark, setIsDark] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 300);

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80;
      if (nearBottom) {
        setActiveHref("#contact");
        return;
      }

      const threshold = window.innerHeight * 0.42;
      let current = "#home";
      for (const item of DOCK_ITEMS) {
        const el = document.querySelector(item.href);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= threshold) {
            current = item.href;
          }
        }
      }
      setActiveHref(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    const raf = requestAnimationFrame(() => {
      const saved = localStorage.getItem("theme");
      if (saved === "dark") {
        document.documentElement.classList.add("dark");
        setIsDark(true);
      }
    });

    const update = () => {
      try {
        const now = new Date();
        setTimeStr(
          now.toLocaleTimeString("en-US", {
            timeZone: "Asia/Karachi",
            hour: "2-digit",
            minute: "2-digit",
          })
        );
      } catch {
        setTimeStr("PKT");
      }
    };
    update();
    const id = setInterval(update, 30000);
    const onThemeEvent = (e: Event) => {
      const custom = e as CustomEvent<boolean>;
      setIsDark(Boolean(custom.detail));
    };
    window.addEventListener("theme-changed", onThemeEvent);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("theme-changed", onThemeEvent);
      cancelAnimationFrame(raf);
      clearInterval(id);
    };
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    if (next) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 border-b border-subtle bg-page/85 backdrop-blur-md transition-colors">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8 lg:px-12 xl:px-14 2xl:max-w-[1380px] 2xl:px-16">
          <a
            href="#home"
            aria-label="Mehvish Bhatti — Home"
            className="group inline-flex items-center transition-opacity hover:opacity-90"
          >
            <BrandLogo className="h-9 w-9 transition-transform duration-300 group-hover:scale-105" />
          </a>

          <div className="flex items-center gap-3 font-mono text-xs text-muted">
            <span className="hidden items-center gap-2 sm:inline-flex">
              <span className="h-2 w-2 rounded-full bg-accent" />
              Available for Opportunities
            </span>
            {timeStr && (
              <span className="hidden rounded-md border border-subtle bg-surface px-2.5 py-1 text-[11px] text-accent sm:inline-block">
                LHR {timeStr}
              </span>
            )}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-subtle bg-surface text-main transition-colors hover:border-accent hover:text-accent"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <nav
        aria-label="Floating Dock Navigation"
        className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 z-50 -translate-x-1/2"
      >
        <div className="flex items-center gap-1 rounded-2xl border border-subtle bg-surface/95 p-1.5 shadow-[0_16px_40px_rgba(0,0,0,0.12)] backdrop-blur-xl">
          {DOCK_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setActiveHref(item.href)}
                className={`relative z-10 flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium transition-colors duration-200 ${
                  isActive
                    ? "text-accent-contrast"
                    : "text-muted hover:text-main"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="dock-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-xl bg-accent shadow-sm"
                  />
                )}
                <Icon className="h-4 w-4" />
                <span className="hidden sm:inline">{item.label}</span>
              </a>
            );
          })}
          {showTop && (
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
              className="flex items-center gap-1.5 rounded-xl border-l border-subtle bg-elevated px-3 py-2 text-xs font-semibold text-accent transition-all hover:bg-accent hover:text-accent-contrast"
            >
              <ArrowUp className="h-4 w-4" />
              <span className="hidden sm:inline">Top</span>
            </button>
          )}
        </div>
      </nav>
      {/* Right-Middle Floating WhatsApp & LinkedIn Tab */}
      <aside
        aria-label="Quick Social Links"
        className="fixed right-0 top-1/2 z-50 -translate-y-1/2"
      >
        <div className="flex flex-col overflow-hidden rounded-l-2xl border border-r-0 border-subtle bg-surface/95 shadow-[0_12px_36px_rgba(0,0,0,0.14)] backdrop-blur-xl">
          <a
            href="https://wa.me/923144324708"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="group flex flex-col items-center gap-1 px-2 py-2.5 text-main transition-colors hover:bg-accent hover:text-accent-contrast sm:px-3 sm:py-3"
          >
            <MessageCircle className="h-4 w-4 text-accent transition-colors group-hover:text-accent-contrast sm:h-5 sm:w-5" />
            <span className="text-[9px] font-bold tracking-tight sm:text-[10px]">
              WhatsApp
            </span>
            <Plus className="h-3 w-3 text-muted transition-transform group-hover:rotate-90 group-hover:text-accent-contrast sm:h-3.5 sm:w-3.5" />
          </a>

          <div className="mx-2 h-px bg-subtle" />

          <a
            href={PORTFOLIO_DATA.contact.linkedinUrl}
            target={
              PORTFOLIO_DATA.contact.linkedinUrl.startsWith("http")
                ? "_blank"
                : undefined
            }
            rel={
              PORTFOLIO_DATA.contact.linkedinUrl.startsWith("http")
                ? "noopener noreferrer"
                : undefined
            }
            aria-label="LinkedIn Profile"
            className="group flex flex-col items-center gap-1 px-2 py-2.5 text-main transition-colors hover:bg-accent hover:text-accent-contrast sm:px-3 sm:py-3"
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
              className="h-4 w-4 text-accent transition-colors group-hover:text-accent-contrast sm:h-5 sm:w-5"
            >
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
            </svg>
            <span className="text-[9px] font-bold tracking-tight sm:text-[10px]">
              LinkedIn
            </span>
            <Plus className="h-3 w-3 text-muted transition-transform group-hover:rotate-90 group-hover:text-accent-contrast sm:h-3.5 sm:w-3.5" />
          </a>
        </div>
      </aside>
    </>
  );
}
