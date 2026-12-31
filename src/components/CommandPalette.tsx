"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Home,
  Compass,
  Code2,
  Briefcase,
  FolderGit2,
  MessageSquareQuote,
  Mail,
  Copy,
  SunMoon,
  MessageCircle,
  X,
  Check,
  CornerDownLeft,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

interface CommandItem {
  id: string;
  label: string;
  group: "Navigate" | "Actions";
  shortcut?: string;
  icon: React.ComponentType<{ className?: string }>;
  action: () => void;
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  };

  const items: CommandItem[] = useMemo(
    () => [
      {
        id: "nav-home",
        label: "Go to Hero / Overview",
        group: "Navigate",
        icon: Home,
        action: () => {
          document.querySelector("#home")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "nav-strategy",
        label: "Go to Digital Strategy",
        group: "Navigate",
        icon: Compass,
        action: () => {
          document.querySelector("#strategy")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "nav-skills",
        label: "Go to Skills & 3D Stack Orbit",
        group: "Navigate",
        icon: Code2,
        action: () => {
          document.querySelector("#bento")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "nav-experience",
        label: "Go to Career Timeline",
        group: "Navigate",
        icon: Briefcase,
        action: () => {
          document.querySelector("#experience")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "nav-projects",
        label: "Go to Featured Projects",
        group: "Navigate",
        icon: FolderGit2,
        action: () => {
          document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "nav-testimonials",
        label: "Go to Testimonials",
        group: "Navigate",
        icon: MessageSquareQuote,
        action: () => {
          document.querySelector("#testimonials")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "nav-contact",
        label: "Go to Contact",
        group: "Navigate",
        icon: Mail,
        action: () => {
          document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "act-theme",
        label: "Toggle Light / Dark Mode",
        group: "Actions",
        shortcut: "Theme",
        icon: SunMoon,
        action: () => {
          const isDark = document.documentElement.classList.toggle("dark");
          localStorage.setItem("theme", isDark ? "dark" : "light");
          window.dispatchEvent(new CustomEvent("theme-changed", { detail: isDark }));
          showToast(isDark ? "Switched to Dark Mode" : "Switched to Light Mode");
        },
      },
      {
        id: "act-email",
        label: `Copy Email (${PORTFOLIO_DATA.contact.email})`,
        group: "Actions",
        shortcut: "Copy",
        icon: Copy,
        action: async () => {
          try {
            await navigator.clipboard.writeText(PORTFOLIO_DATA.contact.email);
            showToast("Email copied to clipboard");
          } catch {
            // Ignore clipboard errors
          }
        },
      },
      {
        id: "act-phone",
        label: `Copy Phone (${PORTFOLIO_DATA.contact.phone})`,
        group: "Actions",
        shortcut: "Copy",
        icon: Copy,
        action: async () => {
          try {
            await navigator.clipboard.writeText(PORTFOLIO_DATA.contact.phone);
            showToast("Phone number copied");
          } catch {
            // Ignore clipboard errors
          }
        },
      },
      {
        id: "act-whatsapp",
        label: "Chat on WhatsApp",
        group: "Actions",
        shortcut: "External",
        icon: MessageCircle,
        action: () => {
          window.open("https://wa.me/923144324708", "_blank", "noopener,noreferrer");
        },
      },
    ],
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
        setQuery("");
        setActiveIdx(0);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };

    const onCustomOpen = () => {
      setOpen(true);
      setQuery("");
      setActiveIdx(0);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onCustomOpen);
    };
  }, []);

  const runItem = (item: CommandItem) => {
    setOpen(false);
    item.action();
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((i) =>
        filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === "Enter" && filtered[activeIdx]) {
      e.preventDefault();
      runItem(filtered[activeIdx]);
    }
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[1000] flex items-start justify-center bg-black/55 px-4 pt-[14vh] backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -12 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg overflow-hidden rounded-2xl border border-subtle bg-surface shadow-[0_30px_90px_-15px_rgba(0,0,0,0.45)]"
              role="dialog"
              aria-modal="true"
              aria-label="Command Palette"
            >
              {/* Search Input */}
              <div className="flex items-center gap-3 border-b border-subtle px-4 py-3.5">
                <Search className="h-4 w-4 shrink-0 text-accent" />
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setActiveIdx(0);
                  }}
                  onKeyDown={handleInputKeyDown}
                  placeholder="Jump to section or run an action..."
                  className="w-full bg-transparent text-sm text-main placeholder:text-muted/70 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close command palette"
                  className="rounded-lg border border-subtle p-1 text-muted hover:text-main"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Command List */}
              <div className="max-h-[340px] overflow-y-auto p-2">
                {filtered.length === 0 ? (
                  <p className="py-8 text-center font-mono text-xs text-muted">
                    No matching commands found.
                  </p>
                ) : (
                  <ul className="space-y-1">
                    {filtered.map((item, idx) => {
                      const Icon = item.icon;
                      const active = idx === activeIdx;
                      return (
                        <li key={item.id}>
                          <button
                            type="button"
                            onMouseEnter={() => setActiveIdx(idx)}
                            onClick={() => runItem(item)}
                            className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm transition-colors ${
                              active
                                ? "bg-accent text-accent-contrast"
                                : "text-main hover:bg-elevated"
                            }`}
                          >
                            <span className="flex items-center gap-3">
                              <Icon
                                className={`h-4 w-4 ${
                                  active ? "text-accent-contrast" : "text-accent"
                                }`}
                              />
                              <span className="font-medium">{item.label}</span>
                            </span>

                            <span className="flex items-center gap-1.5 font-mono text-[10px] opacity-75">
                              <span>{item.shortcut || item.group}</span>
                              {active && <CornerDownLeft className="h-3 w-3" />}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              {/* Footer Hints */}
              <div className="flex items-center justify-between border-t border-subtle bg-elevated px-4 py-2 font-mono text-[10px] text-muted">
                <span>&uarr;&darr; Navigate · &crarr; Select</span>
                <span>ESC Close</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Instant Feedback Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            className="fixed right-5 top-20 z-[1001] flex items-center gap-2 rounded-xl border border-accent/30 bg-surface px-4 py-2.5 text-xs font-semibold text-main shadow-xl backdrop-blur-md"
          >
            <Check className="h-4 w-4 text-accent" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
