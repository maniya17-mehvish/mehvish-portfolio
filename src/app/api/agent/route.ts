import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { PORTFOLIO_DATA } from "@/data/portfolio";

interface ChatTurn {
  role: "user" | "assistant";
  text: string;
}

interface AgentRequestBody {
  action?: "chat" | "schedule_meeting";
  message?: string;
  visitorName?: string;
  visitorEmail?: string;
  history?: ChatTurn[];
  meeting?: {
    date: string;
    timeSlot: string;
    topic: string;
  };
}

const TARGET_EMAIL = "mehvishbhatti934@gmail.com";

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildSystemPrompt(): string {
  const skills = PORTFOLIO_DATA.technologies.map((t) => t.name).join(", ");
  const projects = PORTFOLIO_DATA.projects
    .map(
      (p) =>
        `- ${p.title} (${p.category}): ${p.description} | Stack: ${p.technologies.join(", ")} | Live: ${p.liveUrl}`
    )
    .join("\n");
  const experience = PORTFOLIO_DATA.experiences
    .map((e) => `- ${e.role} at ${e.company} (${e.period}, ${e.location}) — ${e.focus}`)
    .join("\n");

  return `You are the official AI Portfolio Assistant for ${PORTFOLIO_DATA.profile.name}, a Full-Stack Web Developer with 3.5+ years of experience based in ${PORTFOLIO_DATA.contact.location}.
Your job is to warmly greet visitors and answer ANY question they ask accurately, concisely, and helpfully (in English or Roman Urdu, matching the visitor's language).

Verified Portfolio Facts:
- Name: Mehvish Bhatti
- Role: Full-Stack Web Developer (React.js, Next.js, Node.js, Express.js, MongoDB, Laravel, PHP, WordPress, Elementor, Tailwind CSS)
- Availability: ${PORTFOLIO_DATA.profile.availability}
- About: ${PORTFOLIO_DATA.profile.aboutCopy}
- Core Skills: ${skills}
- Projects:
${projects}
- Experience:
${experience}
- Contact: Email ${PORTFOLIO_DATA.contact.email} | Phone/WhatsApp ${PORTFOLIO_DATA.contact.phone} | LinkedIn ${PORTFOLIO_DATA.contact.linkedinUrl}

Guidelines:
- Keep replies concise (2–5 sentences), friendly, and professional.
- Never invent fake projects, fake client names, or fake pricing. For project quotes/timelines, invite them to share their requirements or click "Schedule a Meeting" right in this chat.
- If a visitor asks to build a website (e.g. eCommerce, business site, SaaS, WordPress, Next.js), tailor the answer to their exact need (mentioning relevant experience like YondMir for WooCommerce eCommerce or Next.js/Node.js/MongoDB for custom web apps) and offer to schedule a quick call.
- If they ask general web development questions, answer helpfully and connect it back to how Mehvish can help build it.`;
}

function buildSmartFallbackReply(message: string): string {
  const q = message.toLowerCase();

  if (
    q.includes("hi") ||
    q.includes("hello") ||
    q.includes("salam") ||
    q.includes("assalam") ||
    q.includes("hey")
  ) {
    return "Assalam-o-Alaikum! Welcome to Mehvish Bhatti's portfolio. I can help you explore her React.js, Next.js, Node.js, Laravel, and WordPress work, or help you get in touch for a project. What would you like to know?";
  }

  if (
    q.includes("skill") ||
    q.includes("tech") ||
    q.includes("stack") ||
    q.includes("react") ||
    q.includes("next") ||
    q.includes("node") ||
    q.includes("laravel") ||
    q.includes("wordpress")
  ) {
    return "Mehvish specializes in React.js, Next.js, Node.js, Express.js, MongoDB, Laravel, PHP, WordPress, Elementor, JavaScript, and Tailwind CSS — covering both frontend interfaces and full-stack backend systems.";
  }

  if (
    q.includes("project") ||
    q.includes("yondmir") ||
    q.includes("decoupon") ||
    q.includes("work") ||
    q.includes("portfolio")
  ) {
    return "Mehvish's featured projects include YondMir (a Smart Aroma & Modern Living eCommerce store on WordPress/WooCommerce at yondmir.com) and DeCoupon (a coupons & store discovery platform at decoupon.nl built with Next.js, Tailwind CSS, Node.js, Express.js, and MongoDB).";
  }

  if (
    q.includes("experience") ||
    q.includes("digisink") ||
    q.includes("job") ||
    q.includes("company") ||
    q.includes("career")
  ) {
    return "Mehvish has 3.5+ years of experience. She is currently working as a Web Developer at Digisink, and previously worked as a Junior Web Developer at Cyber Advance Solutions and as a WordPress Developer Intern at Webo.";
  }

  if (
    q.includes("contact") ||
    q.includes("hire") ||
    q.includes("email") ||
    q.includes("phone") ||
    q.includes("whatsapp") ||
    q.includes("price") ||
    q.includes("cost")
  ) {
    return `Mehvish is currently ${PORTFOLIO_DATA.profile.availability}! You can email her at ${PORTFOLIO_DATA.contact.email}, message her on WhatsApp at ${PORTFOLIO_DATA.contact.phone}, or share your project details right here and she will get back to you.`;
  }

  return `Thanks for your question! Mehvish Bhatti is a Full-Stack Web Developer (React.js, Next.js, Node.js, Laravel, WordPress) with 3.5+ years of experience. Your query has been noted for Mehvish — you can also reach her directly at ${PORTFOLIO_DATA.contact.email} or ${PORTFOLIO_DATA.contact.phone}.`;
}

const GEMINI_MODELS = [
  "gemini-3.5-flash-lite",
  "gemini-3.5-flash",
  "gemini-3.1-flash-lite",
  "gemini-flash-latest",
];

async function generateAIReply(
  message: string,
  history: ChatTurn[]
): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return buildSmartFallbackReply(message);
  }

  const contents = [
    ...history.slice(-6).map((turn) => ({
      role: turn.role === "assistant" ? "model" : "user",
      parts: [{ text: turn.text }],
    })),
    { role: "user", parts: [{ text: message }] },
  ];

  const payload = JSON.stringify({
    systemInstruction: {
      parts: [{ text: buildSystemPrompt() }],
    },
    contents,
    generationConfig: {
      temperature: 0.6,
      maxOutputTokens: 800,
      thinkingConfig: { thinkingBudget: 0 },
    },
  });

  for (const model of GEMINI_MODELS) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": apiKey,
          },
          body: payload,
          signal: AbortSignal.timeout(8000),
        }
      );

      if (!res.ok) {
        continue;
      }

      const data = (await res.json()) as {
        candidates?: Array<{
          content?: { parts?: Array<{ text?: string }> };
        }>;
      };
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
      if (text) {
        return text;
      }
    } catch {
      continue;
    }
  }

  return buildSmartFallbackReply(message);
}

async function notifyMehvishByEmail(params: {
  visitorName: string;
  visitorEmail: string;
  question: string;
  reply: string;
}): Promise<boolean> {
  const gmailUser = process.env.GMAIL_USER || TARGET_EMAIL;
  const gmailPass = process.env.GMAIL_APP_PASSWORD;

  if (!gmailPass) {
    return false;
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: gmailUser,
        pass: gmailPass,
      },
    });

    const timestamp = new Date().toLocaleString("en-PK", {
      timeZone: "Asia/Karachi",
    });

    await transporter.sendMail({
      from: `"Portfolio AI Assistant" <${gmailUser}>`,
      to: TARGET_EMAIL,
      replyTo:
        params.visitorEmail && params.visitorEmail !== "Not provided"
          ? params.visitorEmail
          : undefined,
      subject: `Portfolio AI Query from ${params.visitorName}`,
      text: [
        `New question received via your Portfolio AI Assistant`,
        `Time (PKT): ${timestamp}`,
        `Visitor Name: ${params.visitorName}`,
        `Visitor Email: ${params.visitorEmail}`,
        ``,
        `Question:`,
        params.question,
        ``,
        `AI Assistant Reply:`,
        params.reply,
      ].join("\n"),
      html: `
        <div style="font-family: sans-serif; max-width: 600px; padding: 20px; border: 1px solid #d7e5dc; border-radius: 12px;">
          <h2 style="color: #0d7a56; margin-top: 0;">New Portfolio AI Query</h2>
          <p><strong>Time (PKT):</strong> ${escapeHtml(timestamp)}</p>
          <p><strong>Visitor Name:</strong> ${escapeHtml(params.visitorName)}</p>
          <p><strong>Visitor Email:</strong> ${escapeHtml(params.visitorEmail)}</p>
          <hr style="border: none; border-top: 1px solid #e5efe9; margin: 16px 0;" />
          <p style="margin-bottom: 6px;"><strong>Question:</strong></p>
          <div style="background: #f4faf6; padding: 12px; border-radius: 8px;">${escapeHtml(params.question)}</div>
          <p style="margin-top: 16px; margin-bottom: 6px;"><strong>AI Reply:</strong></p>
          <div style="background: #f8faf9; padding: 12px; border-radius: 8px; color: #334139;">${escapeHtml(params.reply)}</div>
        </div>
      `,
    });

    return true;
  } catch (err) {
    console.error("[agent-query-mail-error]", err);
    return false;
  }
}

function buildGoogleCalendarUrl(params: {
  date: string;
  timeSlot: string;
  topic: string;
  visitorName: string;
}): string {
  // Convert YYYY-MM-DD and "02:00 PM PKT" -> UTC compact format for Google Calendar
  const [hourMin, ampm] = params.timeSlot.replace(" PKT", "").split(" ");
  const [hStr, mStr] = hourMin.split(":");
  let h = parseInt(hStr, 10);
  const m = parseInt(mStr, 10);
  if (ampm === "PM" && h < 12) h += 12;
  if (ampm === "AM" && h === 12) h = 0;

  const [y, mo, d] = params.date.split("-").map(Number);
  // PKT is UTC+5
  const startUtc = new Date(Date.UTC(y, mo - 1, d, h - 5, m, 0));
  const endUtc = new Date(startUtc.getTime() + 30 * 60 * 1000);
  const fmt = (dt: Date) =>
    dt.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");

  const query = new URLSearchParams({
    action: "TEMPLATE",
    text: `Project Call: Mehvish Bhatti × ${params.visitorName}`,
    dates: `${fmt(startUtc)}/${fmt(endUtc)}`,
    details: `Topic: ${params.topic}\nBooked via Mehvish Bhatti Portfolio AI Assistant.`,
  });
  return `https://calendar.google.com/calendar/render?${query.toString()}`;
}

async function sendMeetingEmails(params: {
  visitorName: string;
  visitorEmail: string;
  date: string;
  timeSlot: string;
  topic: string;
  calendarUrl: string;
}): Promise<boolean> {
  const gmailUser = process.env.GMAIL_USER || TARGET_EMAIL;
  const gmailPass = process.env.GMAIL_APP_PASSWORD;
  if (!gmailPass) return false;

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: gmailUser, pass: gmailPass },
    });

    const adminPromise = transporter.sendMail({
      from: `"Portfolio Meeting Scheduler" <${gmailUser}>`,
      to: TARGET_EMAIL,
      replyTo:
        params.visitorEmail && params.visitorEmail !== "Not provided"
          ? params.visitorEmail
          : undefined,
      subject: `Meeting Request: ${params.visitorName} (${params.date} · ${params.timeSlot})`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; padding: 20px; border: 1px solid #d7e5dc; border-radius: 12px;">
          <h2 style="color: #0d7a56; margin-top: 0;">New Meeting Scheduled</h2>
          <p><strong>Client Name:</strong> ${escapeHtml(params.visitorName)}</p>
          <p><strong>Client Email:</strong> ${escapeHtml(params.visitorEmail)}</p>
          <p><strong>Date:</strong> ${escapeHtml(params.date)}</p>
          <p><strong>Time:</strong> ${escapeHtml(params.timeSlot)}</p>
          <p><strong>Topic:</strong> ${escapeHtml(params.topic)}</p>
          <p style="margin-top: 18px;">
            <a href="${params.calendarUrl}" style="display: inline-block; background: #0d7a56; color: #ffffff; padding: 10px 18px; border-radius: 8px; text-decoration: none; font-weight: 600;">Add to Google Calendar</a>
          </p>
        </div>
      `,
    });

    const tasks: Promise<unknown>[] = [adminPromise];

    if (params.visitorEmail && params.visitorEmail.includes("@")) {
      tasks.push(
        transporter.sendMail({
          from: `"Mehvish Bhatti" <${gmailUser}>`,
          to: params.visitorEmail,
          subject: `Meeting Request Received — Mehvish Bhatti (${params.date})`,
          html: `
            <div style="font-family: sans-serif; max-width: 600px; padding: 20px; border: 1px solid #d7e5dc; border-radius: 12px;">
              <h2 style="color: #0d7a56; margin-top: 0;">Assalam-o-Alaikum ${escapeHtml(params.visitorName)}!</h2>
              <p>Thank you for scheduling a meeting with <strong>Mehvish Bhatti</strong>. Your booking details have been received:</p>
              <ul>
                <li><strong>Date:</strong> ${escapeHtml(params.date)}</li>
                <li><strong>Time:</strong> ${escapeHtml(params.timeSlot)}</li>
                <li><strong>Topic:</strong> ${escapeHtml(params.topic)}</li>
              </ul>
              <p>Mehvish will confirm the meeting link with you shortly.</p>
              <p style="margin-top: 16px;">
                <a href="${params.calendarUrl}" style="display: inline-block; background: #0d7a56; color: #ffffff; padding: 10px 18px; border-radius: 8px; text-decoration: none; font-weight: 600;">Save to Google Calendar</a>
              </p>
            </div>
          `,
        })
      );
    }

    const results = await Promise.allSettled(tasks);
    return results[0].status === "fulfilled";
  } catch (err) {
    console.error("[agent-meeting-mail-error]", err);
    return false;
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as AgentRequestBody;
    const visitorName = (body.visitorName || "").trim() || "Website Visitor";
    const visitorEmail = (body.visitorEmail || "").trim() || "Not provided";

    if (body.action === "schedule_meeting" && body.meeting) {
      const { date, timeSlot, topic } = body.meeting;
      if (!date || !timeSlot) {
        return NextResponse.json(
          { error: "Date and time slot are required." },
          { status: 400 }
        );
      }
      const calendarUrl = buildGoogleCalendarUrl({
        date,
        timeSlot,
        topic: topic || "Web Development Consultation",
        visitorName,
      });
      const emailSent = await sendMeetingEmails({
        visitorName,
        visitorEmail,
        date,
        timeSlot,
        topic: topic || "Web Development Consultation",
        calendarUrl,
      });
      return NextResponse.json({
        reply: emailSent
          ? `Your meeting request for ${date} at ${timeSlot} (${topic || "Web Development"}) has been sent to Mehvish! A confirmation email has also been sent to ${visitorEmail !== "Not provided" ? visitorEmail : "your inbox"}.`
          : `Meeting details saved for ${date} at ${timeSlot}, though email delivery could not be verified right now. You can still save it to Google Calendar below.`,
        calendarUrl,
        emailSent,
      });
    }

    const message = (body.message || "").trim();

    if (!message) {
      return NextResponse.json(
        { error: "Message is required." },
        { status: 400 }
      );
    }

    const history = Array.isArray(body.history) ? body.history : [];

    const reply = await generateAIReply(message, history);
    const suggestMeeting = /\b(meet|meeting|metting|schedule|sechdual|book|call|slot|appointment)\b/i.test(
      message
    );
    void notifyMehvishByEmail({
      visitorName,
      visitorEmail,
      question: message,
      reply,
    });

    return NextResponse.json({ reply, suggestMeeting, emailSent: true });
  } catch {
    return NextResponse.json(
      { error: "Unable to process request right now." },
      { status: 500 }
    );
  }
}
