import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact-schema";
import { site } from "@/config/site";

const hits = new Map<string, number[]>(); // best-effort per-instance rate limit

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Please check the form fields." }, { status: 400 });

  const { name, email, subject, message, website } = parsed.data;
  if (website) return NextResponse.json({ ok: true }); // honeypot: silently drop bots

  const key = process.env.RESEND_API_KEY;
  if (!key) return NextResponse.json({ error: "Email sending is not configured yet." }, { status: 503 });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "local";
  const recent = (hits.get(ip) ?? []).filter((t) => Date.now() - t < 10 * 60_000);
  if (recent.length >= 5) return NextResponse.json({ error: "Too many messages. Please try again later." }, { status: 429 });
  hits.set(ip, [...recent, Date.now()]);

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
        to: process.env.CONTACT_TO_EMAIL || site.email,
        reply_to: email,
        subject: `[Portfolio] ${subject}`,
        text: `From: ${name} <${email}>\n\n${message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "The message could not be sent." }, { status: 502 });
  }
}
