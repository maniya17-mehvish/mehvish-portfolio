"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin, Copy, Check, Send, ArrowUpRight } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied(null), 1800);
    } catch {
      // Ignore
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setSent(false), 4500);
  };

  return (
    <section id="contact" className="relative overflow-hidden pt-20 pb-28">
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-8 rounded-3xl border border-subtle bg-surface p-6 shadow-xs sm:p-10 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="font-mono text-xs tracking-wider text-accent uppercase">
                Get in Touch
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-main">
                Let&apos;s build your next web project.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Reach out directly via email, phone, or the form.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-center justify-between rounded-xl border border-subtle bg-elevated p-3.5">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <Mail className="h-4 w-4 shrink-0 text-accent" />
                    <a
                      href={`mailto:${PORTFOLIO_DATA.contact.email}`}
                      className="truncate text-sm text-main hover:text-accent"
                    >
                      {PORTFOLIO_DATA.contact.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(PORTFOLIO_DATA.contact.email, "email")}
                    aria-label="Copy email"
                    className="p-1.5 text-muted hover:text-accent"
                  >
                    {copied === "email" ? (
                      <Check className="h-4 w-4 text-accent" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-subtle bg-elevated p-3.5">
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-accent" />
                    <a
                      href={`tel:${PORTFOLIO_DATA.contact.phone.replace(/\s+/g, "")}`}
                      className="text-sm text-main hover:text-accent"
                    >
                      {PORTFOLIO_DATA.contact.phone}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(PORTFOLIO_DATA.contact.phone, "phone")}
                    aria-label="Copy phone"
                    className="p-1.5 text-muted hover:text-accent"
                  >
                    {copied === "phone" ? (
                      <Check className="h-4 w-4 text-accent" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-subtle bg-elevated p-3.5 text-sm text-muted">
                  <MapPin className="h-4 w-4 shrink-0 text-accent" />
                  <span>{PORTFOLIO_DATA.contact.location}</span>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <a
                href={PORTFOLIO_DATA.contact.linkedinUrl}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-accent hover:underline"
              >
                <span>{PORTFOLIO_DATA.contact.linkedinLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                type="text"
                required
                placeholder="Name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full rounded-xl border border-subtle bg-elevated px-4 py-3 text-sm text-main placeholder:text-muted/60 focus:border-accent focus:outline-none"
              />
              <input
                type="email"
                required
                placeholder="Email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full rounded-xl border border-subtle bg-elevated px-4 py-3 text-sm text-main placeholder:text-muted/60 focus:border-accent focus:outline-none"
              />
            </div>

            <input
              type="text"
              required
              placeholder="Subject"
              value={formData.subject}
              onChange={(e) =>
                setFormData({ ...formData, subject: e.target.value })
              }
              className="w-full rounded-xl border border-subtle bg-elevated px-4 py-3 text-sm text-main placeholder:text-muted/60 focus:border-accent focus:outline-none"
            />

            <textarea
              rows={4}
              required
              placeholder="Your message..."
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              className="w-full resize-none rounded-xl border border-subtle bg-elevated px-4 py-3 text-sm text-main placeholder:text-muted/60 focus:border-accent focus:outline-none"
            />

            <div className="flex items-center gap-4">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-accent-contrast transition-colors hover:bg-accent-hover"
              >
                {sent ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Sent</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send className="h-4 w-4" />
                  </>
                )}
              </button>
              {sent && (
                <span className="font-mono text-xs text-accent">
                  Message received!
                </span>
              )}
            </div>
          </form>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none relative z-0 -mt-4 text-center font-script text-[6.5rem] leading-none font-bold tracking-tight text-main/[0.055] select-none sm:text-[11rem]"
      >
        Connect
      </div>
    </section>
  );
}
