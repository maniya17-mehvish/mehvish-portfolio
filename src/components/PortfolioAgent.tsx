"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Send,
  Sparkles,
  UserCheck,
  X,
  Pencil,
  Calendar,
  ExternalLink,
} from "lucide-react";

function AiOrbIcon({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect x="4" y="11" width="2.6" height="6" rx="1.3" fill="currentColor" opacity="0.7" />
      <rect x="8.35" y="7" width="2.6" height="14" rx="1.3" fill="currentColor" opacity="0.9" />
      <rect x="12.7" y="4.5" width="2.6" height="19" rx="1.3" fill="currentColor" />
      <rect x="17.05" y="8" width="2.6" height="12" rx="1.3" fill="currentColor" opacity="0.9" />
      <rect x="21.4" y="11" width="2.6" height="6" rx="1.3" fill="currentColor" opacity="0.7" />
    </svg>
  );
}

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  calendarUrl?: string;
}

function renderInlineMarkdown(line: string): React.ReactNode[] {
  const tokenRegex =
    /(\*\*[^*]+\*\*|\[[^\]]+\]\((?:https?:\/\/|mailto:|tel:)[^)]+\)|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g;
  const parts = line.split(tokenRegex);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold text-main">
          {part.slice(2, -2)}
        </strong>
      );
    }
    const linkMatch = part.match(
      /^\[([^\]]+)\]\(((?:https?:\/\/|mailto:|tel:)[^)]+)\)$/
    );
    if (linkMatch) {
      const isExternal = linkMatch[2].startsWith("http");
      return (
        <a
          key={idx}
          href={linkMatch[2]}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          className="font-medium text-accent underline underline-offset-2 hover:opacity-80"
        >
          {linkMatch[1]}
        </a>
      );
    }
    if (/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(part)) {
      return (
        <a
          key={idx}
          href={`mailto:${part}`}
          className="font-medium text-accent underline underline-offset-2 hover:opacity-80"
        >
          {part}
        </a>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function FormattedMessage({ text }: { text: string }) {
  const lines = text.split(/\r?\n/);
  return (
    <div className="space-y-1.5">
      {lines.map((rawLine, i) => {
        const line = rawLine.trim();
        if (!line) return null;
        const bulletMatch = line.match(/^(?:\*|-)\s+(.*)$/);
        if (bulletMatch) {
          return (
            <div key={i} className="flex items-start gap-2 pl-0.5">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              <span>{renderInlineMarkdown(bulletMatch[1])}</span>
            </div>
          );
        }
        return <p key={i}>{renderInlineMarkdown(line)}</p>;
      })}
    </div>
  );
}

const TIME_SLOTS = [
  "11:00 AM PKT",
  "02:00 PM PKT",
  "05:00 PM PKT",
  "08:00 PM PKT",
];

const INITIAL_GREETING: ChatMessage = {
  id: "greeting",
  role: "assistant",
  text: "Assalam-o-Alaikum! 👋 Welcome to Mehvish Bhatti's portfolio. I'm her AI Assistant — ask me anything about her skills, projects (YondMir & DeCoupon), experience at Digisink, or starting a project!",
};

const QUICK_PROMPTS = [
  "What are Mehvish's core skills?",
  "Tell me about YondMir & DeCoupon",
  "Experience at Digisink?",
  "How can I hire Mehvish?",
];

export function PortfolioAgent() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_GREETING]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [visitorName, setVisitorName] = useState("");
  const [visitorEmail, setVisitorEmail] = useState("");
  const [editingInfo, setEditingInfo] = useState(true);
  const [showScheduler, setShowScheduler] = useState(false);
  const [meetingDate, setMeetingDate] = useState("");
  const [meetingTime, setMeetingTime] = useState(TIME_SLOTS[1]);
  const [meetingTopic, setMeetingTopic] = useState("");
  const endRef = useRef<HTMLDivElement>(null);
  const idRef = useRef(0);

  const scheduleMeeting = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!meetingDate || loading) return;
    setLoading(true);
    setShowScheduler(false);

    idRef.current += 1;
    setMessages((prev) => [
      ...prev,
      {
        id: `u-${idRef.current}`,
        role: "user",
        text: `Schedule a meeting on ${meetingDate} at ${meetingTime}${meetingTopic ? ` — ${meetingTopic}` : ""}`,
      },
    ]);

    try {
      const res = await fetch("/api/agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "schedule_meeting",
          visitorName: visitorName.trim(),
          visitorEmail: visitorEmail.trim(),
          meeting: {
            date: meetingDate,
            timeSlot: meetingTime,
            topic: meetingTopic.trim() || "Web Development Consultation",
          },
        }),
      });
      const data = (await res.json()) as {
        reply?: string;
        calendarUrl?: string;
      };
      idRef.current += 1;
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${idRef.current}`,
          role: "assistant",
          text:
            data.reply ||
            "Your meeting request has been sent to Mehvish!",
          calendarUrl: data.calendarUrl,
        },
      ]);
      setMeetingTopic("");
    } catch {
      idRef.current += 1;
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${idRef.current}`,
          role: "assistant",
          text: "Could not schedule right now. Please email mehvishbhatti934@gmail.com.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, open, loading]);

  const sendMessage = async (textOverride?: string) => {
    const trimmed = (textOverride ?? input).trim();
    if (!trimmed || loading) return;

    if (visitorName.trim() || visitorEmail.trim()) {
      setEditingInfo(false);
    }

    idRef.current += 1;
    const userMsg: ChatMessage = {
      id: `u-${idRef.current}`,
      role: "user",
      text: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    if (!textOverride) setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          visitorName: visitorName.trim(),
          visitorEmail: visitorEmail.trim(),
          history: nextHistory
            .filter((m) => m.id !== "greeting")
            .map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      const data = (await res.json()) as {
        reply?: string;
        suggestMeeting?: boolean;
      };
      const replyText =
        data.reply ||
        "Thanks for reaching out! Mehvish will review your question shortly.";

      idRef.current += 1;
      const replyId = `a-${idRef.current}`;
      setMessages((prev) => [
        ...prev,
        {
          id: replyId,
          role: "assistant",
          text: replyText,
        },
      ]);
      if (data.suggestMeeting) {
        setShowScheduler(true);
      }
    } catch {
      idRef.current += 1;
      const errId = `a-${idRef.current}`;
      setMessages((prev) => [
        ...prev,
        {
          id: errId,
          role: "assistant",
          text: "Sorry, something went wrong. You can reach Mehvish directly at mehvishbhatti934@gmail.com.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Chat Window — Independently fixed above the circular button */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 340, damping: 28 }}
            className="fixed bottom-36 right-4 z-50 flex h-[470px] w-[calc(100vw-2rem)] max-w-[375px] origin-bottom-right flex-col overflow-hidden rounded-3xl border border-subtle bg-surface shadow-[0_24px_64px_-12px_rgba(13,122,86,0.28)] sm:bottom-24 sm:right-6"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-subtle bg-accent px-4 py-3.5 text-accent-contrast">
              <div className="flex items-center gap-2.5">
                <div className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/15 shadow-inner">
                  <AiOrbIcon className="h-5 w-5" />
                  <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-accent bg-emerald-300" />
                </div>
                <div>
                  <p className="text-sm font-bold leading-tight">
                    Mehvish AI Assistant
                  </p>
                  <p className="font-mono text-[10px] opacity-85">
                    Instant answers · Notifies Mehvish
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close AI Assistant"
                className="rounded-full p-1.5 text-accent-contrast/80 transition-colors hover:bg-white/15 hover:text-accent-contrast"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Visitor Info Bar */}
            <div className="border-b border-subtle bg-elevated/70 px-3.5 py-2.5">
              {editingInfo ? (
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Your name"
                    value={visitorName}
                    onChange={(e) => setVisitorName(e.target.value)}
                    className="rounded-lg border border-subtle bg-surface px-2.5 py-1.5 text-xs text-main placeholder:text-muted/65 focus:border-accent focus:outline-none"
                  />
                  <input
                    type="email"
                    placeholder="Your email"
                    value={visitorEmail}
                    onChange={(e) => setVisitorEmail(e.target.value)}
                    className="rounded-lg border border-subtle bg-surface px-2.5 py-1.5 text-xs text-main placeholder:text-muted/65 focus:border-accent focus:outline-none"
                  />
                </div>
              ) : (
                <div className="flex items-center justify-between text-[11px] text-muted">
                  <span className="inline-flex items-center gap-1.5 truncate">
                    <UserCheck className="h-3.5 w-3.5 shrink-0 text-accent" />
                    <span className="truncate">
                      {visitorName || "Visitor"}
                      {visitorEmail ? ` (${visitorEmail})` : ""}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setEditingInfo(true)}
                    className="inline-flex items-center gap-1 font-mono text-[10px] text-accent hover:underline"
                  >
                    <Pencil className="h-2.5 w-2.5" />
                    Edit
                  </button>
                </div>
              )}
            </div>

            {/* Chat Messages */}
            <div
              data-lenis-prevent
              className="flex-1 space-y-3 overflow-y-auto overscroll-contain p-4"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${
                    msg.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                      msg.role === "user"
                        ? "rounded-br-sm bg-accent text-accent-contrast"
                        : "rounded-bl-sm border border-subtle bg-elevated text-main"
                    }`}
                  >
                    {msg.role === "assistant" ? (
                      <FormattedMessage text={msg.text} />
                    ) : (
                      <p>{msg.text}</p>
                    )}
                    {msg.calendarUrl && (
                      <a
                        href={msg.calendarUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-accent px-2.5 py-1.5 font-mono text-[10px] font-semibold text-accent-contrast hover:bg-accent-hover"
                      >
                        <Calendar className="h-3 w-3" />
                        <span>Add to Google Calendar</span>
                        <ExternalLink className="h-2.5 w-2.5" />
                      </a>
                    )}
                  </div>
                </div>
              ))}

              {/* Quick Prompts on fresh chat */}
              {messages.length === 1 && !loading && !showScheduler && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  <button
                    type="button"
                    onClick={() => setShowScheduler(true)}
                    className="inline-flex items-center gap-1 rounded-xl border border-accent bg-accent/15 px-2.5 py-1.5 text-[11px] font-semibold text-accent transition-colors hover:bg-accent hover:text-accent-contrast"
                  >
                    <Calendar className="h-3 w-3" />
                    <span>Schedule a Meeting</span>
                  </button>
                  {QUICK_PROMPTS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => sendMessage(q)}
                      className="rounded-xl border border-subtle bg-surface px-2.5 py-1.5 text-[11px] text-accent transition-colors hover:border-accent hover:bg-accent/10"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}

              {/* Inline Meeting Scheduler Card */}
              {showScheduler && (
                <form
                  onSubmit={scheduleMeeting}
                  className="space-y-2.5 rounded-2xl border border-accent/35 bg-elevated p-3.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-accent">
                      <Calendar className="h-3.5 w-3.5" />
                      Book a Meeting
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowScheduler(false)}
                      className="text-[11px] text-muted hover:text-main"
                    >
                      Cancel
                    </button>
                  </div>
                  {!visitorName.trim() && (
                    <input
                      type="text"
                      required
                      placeholder="Your name"
                      value={visitorName}
                      onChange={(e) => setVisitorName(e.target.value)}
                      className="w-full rounded-lg border border-subtle bg-surface px-2.5 py-1.5 text-xs text-main placeholder:text-muted/65 focus:border-accent focus:outline-none"
                    />
                  )}
                  {!visitorEmail.trim() && (
                    <input
                      type="email"
                      required
                      placeholder="Your email (for meeting confirmation)"
                      value={visitorEmail}
                      onChange={(e) => setVisitorEmail(e.target.value)}
                      className="w-full rounded-lg border border-subtle bg-surface px-2.5 py-1.5 text-xs text-main placeholder:text-muted/65 focus:border-accent focus:outline-none"
                    />
                  )}
                  <input
                    type="date"
                    required
                    value={meetingDate}
                    onChange={(e) => setMeetingDate(e.target.value)}
                    className="w-full rounded-lg border border-subtle bg-surface px-2.5 py-1.5 text-xs text-main focus:border-accent focus:outline-none"
                  />
                  <div className="grid grid-cols-2 gap-1.5">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setMeetingTime(slot)}
                        className={`rounded-lg border px-2 py-1 font-mono text-[10px] transition-colors ${
                          meetingTime === slot
                            ? "border-accent bg-accent text-accent-contrast"
                            : "border-subtle bg-surface text-muted hover:border-accent"
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                  <input
                    type="text"
                    placeholder="Topic (e.g. eCommerce Website)"
                    value={meetingTopic}
                    onChange={(e) => setMeetingTopic(e.target.value)}
                    className="w-full rounded-lg border border-subtle bg-surface px-2.5 py-1.5 text-xs text-main placeholder:text-muted/65 focus:border-accent focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-accent py-2 text-xs font-semibold text-accent-contrast hover:bg-accent-hover"
                  >
                    Confirm Meeting
                  </button>
                </form>
              )}

              {loading && (
                <div className="flex justify-start">
                  <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-subtle bg-elevated px-3.5 py-2.5 text-xs text-muted">
                    <Sparkles className="h-3.5 w-3.5 animate-pulse text-accent" />
                    <span>Thinking...</span>
                  </div>
                </div>
              )}
              <div ref={endRef} />
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage();
              }}
              className="flex items-center gap-2 border-t border-subtle bg-surface p-3"
            >
              <button
                type="button"
                onClick={() => setShowScheduler((s) => !s)}
                aria-label="Schedule a meeting"
                title="Schedule a meeting"
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                  showScheduler
                    ? "border-accent bg-accent text-accent-contrast"
                    : "border-subtle bg-elevated text-accent hover:border-accent"
                }`}
              >
                <Calendar className="h-4 w-4" />
              </button>
              <input
                type="text"
                placeholder="Ask anything about Mehvish..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 rounded-xl border border-subtle bg-elevated px-3.5 py-2 text-xs text-main placeholder:text-muted/65 focus:border-accent focus:outline-none"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send question"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-contrast shadow-sm transition-all hover:bg-accent-hover disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Locked Bottom-Right Circular Orbital AI Trigger */}
      <div className="fixed bottom-20 right-4 z-50 sm:bottom-5 sm:right-6">
        {/* Subtle rotating orbital ring */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1.5 animate-[spin_14s_linear_infinite] rounded-full border border-dashed border-accent/45"
        />
        <motion.button
          type="button"
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.94 }}
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? "Close AI Assistant" : "Open AI Assistant"}
          className="group relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-full bg-accent text-accent-contrast ring-1 ring-inset ring-white/30 shadow-[inset_0_1px_2px_rgba(255,255,255,0.6),0_16px_36px_-6px_rgba(13,122,86,0.5)] transition-colors hover:bg-accent-hover"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/35 to-transparent"
          />
          {open ? (
            <X className="relative z-10 h-5 w-5" />
          ) : (
            <AiOrbIcon className="relative z-10 h-7 w-7 transition-transform duration-300 group-hover:scale-110" />
          )}
        </motion.button>
      </div>
    </>
  );
}
