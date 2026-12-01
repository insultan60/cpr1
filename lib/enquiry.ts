import { SITE } from "@/lib/site";

/* ============================================================================
   Every form on the site (seat requests, group quotes, general contact) sends
   through here.

   The browser posts to /api/enquiry (app/api/enquiry/route.ts), which emails
   the enquiry through Resend. The Resend key never reaches the browser.

   Rule: the visitor is only told it worked if Web3Forms accepted it. If the
   send fails, they get the phone number and email
   instead of a false "thank you".

   SETUP: RESEND_API_KEY, ENQUIRY_TO and ENQUIRY_FROM on the server (Vercel env).
   ========================================================================== */

export type EnquiryState = { ok: boolean; message: string } | null;

const KINDS = {
  seat: "Seat request",
  group: "Group / onsite training quote",
  contact: "General enquiry",
} as const;
type Kind = keyof typeof KINDS;

/** Field name -> label, in the order they appear in the email. */
const FIELDS: [string, string][] = [
  ["name", "Name"],
  ["company", "Organization"],
  ["email", "Email"],
  ["phone", "Phone"],
  ["course", "Course"],
  ["session", "Class date"],
  ["seats", "Seats"],
  ["groupSize", "Group size"],
  ["industry", "Industry"],
  ["location", "Training location"],
  ["city", "City"],
  ["dates", "Preferred dates"],
  ["payment", "Payment"],
  ["message", "Message"],
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Trim, cap length, and strip line breaks from single-line fields. */
const clean = (v: FormDataEntryValue | null, max = 300) =>
  String(v ?? "").replace(/[\r\n]+/g, " ").trim().slice(0, max);

const FALLBACK = `Sorry, your message didn't go through. Please call ${SITE.phone} or email ${SITE.email}.`;

export async function sendEnquiry(_prev: EnquiryState, formData: FormData): Promise<EnquiryState> {
  // Honeypot: hidden from people, filled in by bots. Pretend it worked.
  if (clean(formData.get("website"))) return { ok: true, message: "Thanks! We'll be in touch soon." };

  const kindRaw = clean(formData.get("kind"));
  const kind: Kind = kindRaw in KINDS ? (kindRaw as Kind) : "contact";
  const name = clean(formData.get("name"), 120);
  const email = clean(formData.get("email"), 160);
  const phone = clean(formData.get("phone"), 40);

  if (!name) return { ok: false, message: "Please enter your name." };
  if (!EMAIL_RE.test(email)) return { ok: false, message: "Please enter a valid email address." };
  if (kind !== "contact" && !phone) return { ok: false, message: "Please enter a phone number so we can confirm." };

  const details = Object.fromEntries(
    [["Enquiry type", KINDS[kind]] as [string, string]].concat(
      FIELDS.map(([field, label]) => [label, clean(formData.get(field), field === "message" ? 4000 : 300)] as [string, string]),
    ).filter(([, v]) => v),
  );
  const company = clean(formData.get("company"), 80);

  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/api/enquiry`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        subject: `${KINDS[kind]}: ${name}${company ? ` (${company})` : ""}`,
        replyTo: email,
        details,
      }),
    });
    const data = (await res.json().catch(() => null)) as { ok?: boolean } | null;
    if (!res.ok || !data?.ok) {
      console.error(`[enquiry] send returned ${res.status}`);
      return { ok: false, message: FALLBACK };
    }
  } catch (err) {
    console.error("[enquiry] Send failed:", err);
    return { ok: false, message: FALLBACK };
  }

  const thanks: Record<Kind, string> = {
    seat: "Thanks! We received your seat request and will confirm by phone or email within one business day.",
    group: "Thanks! We received your request and will send a written quote within one business day.",
    contact: "Thanks! We received your message and will reply within one business day.",
  };
  return { ok: true, message: thanks[kind] };
}
