import { NextResponse } from "next/server";
import { restaurant } from "@/lib/data";

/**
 * Large-order / catering inquiries.
 * If RESEND_API_KEY is set in Vercel, the inquiry is emailed straight to the restaurant.
 * If not, this returns 501 and the form opens the customer's email app with the request pre-filled instead.
 */
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return NextResponse.json({ error: "Email service not configured" }, { status: 501 });

  let d: Record<string, string>;
  try {
    d = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  const s = (k: string, max = 200) => String(d[k] ?? "").trim().slice(0, max);
  if (s("website")) return NextResponse.json({ ok: true });

  const name = s("name"), email = s("email"), details = s("details", 4000);
  if (!name || !details || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Please fill in your name, a valid email and what you'd like to order." }, { status: 400 });
  }

  const rows: [string, string][] = [
    ["Name", name],
    ["Company / organization", s("company")],
    ["Email", email],
    ["Phone", s("phone", 40)],
    ["Type of order", s("orderType")],
    ["Date needed", [s("date", 20), s("time", 10)].filter(Boolean).join(" at ")],
    ["Number of people", s("headcount", 10)],
  ].filter(([, v]) => v) as [string, string][];

  const html = `<h2>New large order inquiry</h2><table cellpadding="6">${rows
    .map(([k, v]) => `<tr><td><b>${esc(k)}</b></td><td>${esc(v)}</td></tr>`)
    .join("")}</table><h3>What they'd like to order</h3><p style="white-space:pre-wrap">${esc(details)}</p><p>Reply to this email to answer ${esc(name)} directly.</p>`;
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nWhat they'd like to order:\n${details}`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.INQUIRY_FROM || "One West Kitchen Website <onboarding@resend.dev>",
      to: [process.env.INQUIRY_TO || restaurant.email],
      reply_to: email,
      subject: `Large order inquiry — ${s("company") || name}${s("date", 20) ? ` (${s("date", 20)})` : ""}`,
      html,
      text,
    }),
  });
  if (!res.ok) return NextResponse.json({ error: "We couldn't send your request right now." }, { status: 502 });
  return NextResponse.json({ ok: true });
}
