import { NextResponse } from "next/server";

/* Delivers every form on the site (seat requests, group quotes, contact) by
   email through Resend. The key stays on the server; the browser only ever
   posts to this route (see lib/enquiry.ts).

   Env (Vercel → Settings → Environment Variables, and .env.local):
     RESEND_API_KEY  Resend key that may send from ENQUIRY_FROM's domain
     ENQUIRY_TO      Inbox that receives enquiries
     ENQUIRY_FROM    Sender, on a domain verified in Resend */
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const esc = (v: string) =>
  v.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);

type Body = { subject?: unknown; replyTo?: unknown; details?: unknown };

export async function POST(req: Request) {
  let body: Body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const subject = typeof body.subject === "string" ? body.subject.slice(0, 200) : "Website enquiry";
  const replyTo = typeof body.replyTo === "string" ? body.replyTo.slice(0, 160) : "";
  const details =
    body.details && typeof body.details === "object"
      ? Object.entries(body.details as Record<string, unknown>)
          .filter(([, v]) => typeof v === "string" && v)
          .slice(0, 20)
          .map(([k, v]) => [k.slice(0, 40), (v as string).slice(0, 4000)] as const)
      : [];
  if (!replyTo || !details.length) return NextResponse.json({ ok: false }, { status: 400 });

  const key = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO;
  const from = process.env.ENQUIRY_FROM;
  if (!key || !to || !from) {
    console.error("[enquiry] missing env", { RESEND_API_KEY: !!key, ENQUIRY_TO: !!to, ENQUIRY_FROM: !!from });
    return NextResponse.json({ ok: false }, { status: 500 });
  }

  const text = details.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html = `<div style="font:15px/1.6 Arial,sans-serif;color:#111">
    <p style="margin:0 0 14px;color:#b91c1c;font-weight:bold">${esc(subject)}</p>
    <table style="border-collapse:collapse">${details
      .map(
        ([k, v]) =>
          `<tr><td style="padding:4px 16px 4px 0;color:#666;vertical-align:top">${esc(k)}</td><td style="padding:4px 0;white-space:pre-wrap">${esc(v)}</td></tr>`,
      )
      .join("")}</table></div>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], reply_to: replyTo, subject, text, html }),
    });
    if (!res.ok) {
      console.error("[enquiry] resend rejected", res.status, await res.text());
      return NextResponse.json({ ok: false }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[enquiry] send failed", err);
    return NextResponse.json({ ok: false }, { status: 502 });
  }
}
