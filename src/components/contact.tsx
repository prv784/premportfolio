"use client";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Mail, Send, TriangleAlert } from "lucide-react";
import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";
import { contactSchema, type ContactValues } from "@/lib/contact-schema";
import { mailtoLink, site, whatsappLink } from "@/config/site";
import { Reveal, Section } from "./ui";

const templates = [
  { label: "Job opportunity", text: "Hello Prem, I visited your portfolio and would like to discuss a job opportunity with you." },
  { label: "Internship", text: "Hello Prem, we have an internship opening and would like to talk to you." },
  { label: "Project idea", text: "Hello Prem, I have a project idea and would like to collaborate." },
  { label: "Say hi", text: site.whatsappMessage },
];

function QuickWhatsApp() {
  const [text, setText] = useState(site.whatsappMessage);
  return (
    <div className="card space-y-3 p-5">
      <h3 className="flex items-center gap-2 text-lg font-bold"><FaWhatsapp className="text-[#25d366]" />Quick WhatsApp message</h3>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Message templates">
        {templates.map((t) => <button key={t.label} type="button" className="pill" aria-pressed={text === t.text} onClick={() => setText(t.text)}>{t.label}</button>)}
      </div>
      <label className="block"><span className="sr-only">WhatsApp message</span><textarea className="field" rows={3} value={text} onChange={(e) => setText(e.target.value)} /></label>
      <a href={whatsappLink(text.trim() || site.whatsappMessage)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp w-full"><FaWhatsapp size={20} /> Message Me on WhatsApp</a>
    </div>
  );
}

export function Contact({ emailReady }: { emailReady: boolean }) {
  const [status, setStatus] = useState<{ type: "ok" | "error" | "info"; text: string } | null>(null);
  const { register, handleSubmit, reset, trigger, getValues, control, formState: { errors, isSubmitting } } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", subject: "", message: "", website: "" },
  });
  const length = useWatch({ control, name: "message" }).length;

  const asText = (v: ContactValues) => `${v.message}\n\n— ${v.name} (${v.email})`;

  async function send(values: ContactValues) {
    setStatus(null);
    if (!emailReady) {
      window.location.href = mailtoLink(values.subject, asText(values));
      setStatus({ type: "info", text: "Your email app should open with the message filled in. Press send there to deliver it. If nothing opened, use WhatsApp instead." });
      return;
    }
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "The message could not be sent.");
      setStatus({ type: "ok", text: "Message sent. Thank you, I will reply by email." });
      reset();
    } catch (e) {
      setStatus({ type: "error", text: `${e instanceof Error ? e.message : "Something went wrong."} Please use WhatsApp or email instead.` });
    }
  }

  async function viaWhatsApp() {
    if (!(await trigger())) return;
    const v = getValues();
    window.open(whatsappLink(`*${v.subject}*\n${asText(v)}`), "_blank", "noopener");
    setStatus({ type: "info", text: "WhatsApp is opening with your message. Press send in the chat to deliver it." });
  }

  const field = (name: "name" | "email" | "subject", label: string, type = "text", auto = "off") => (
    <div>
      <label htmlFor={name} className="mb-1 block text-sm font-medium">{label}</label>
      <input id={name} type={type} autoComplete={auto} className="field" aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${name}-error` : undefined} {...register(name)} />
      {errors[name] && <p id={`${name}-error`} className="mt-1 text-sm text-rose-500">{errors[name]?.message}</p>}
    </div>
  );

  const direct = [
    { Icon: FaWhatsapp, label: "WhatsApp", value: `+${site.whatsappNumber.slice(0, 2)} ${site.whatsappNumber.slice(2)}`, href: whatsappLink() },
    { Icon: Mail, label: "Email", value: site.email, href: mailtoLink() },
    { Icon: FaLinkedinIn, label: "LinkedIn", value: "premranjanverma", href: site.links.linkedin },
    { Icon: FaGithub, label: "GitHub", value: site.handles.github, href: site.links.github },
  ];

  return (
    <Section id="contact" title="Let's Build Something Together!" intro="Have an opportunity, project idea, or just want to connect? Feel free to reach out. I'd love to hear from you.">
      <div className="grid gap-6 lg:grid-cols-[1fr_1.15fr]">
        <Reveal className="min-w-0 space-y-4">
          <QuickWhatsApp />
          <a href={mailtoLink()} className="btn btn-primary w-full"><Mail size={19} /> Send Me an Email</a>
          <ul className="grid gap-3 sm:grid-cols-2">
            {direct.map(({ Icon, label, value, href }) => (
              <li key={label} className="min-w-0"><a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="card lift flex items-center gap-3 p-3">
                <Icon size={20} className="shrink-0 text-cyan" />
                <span className="min-w-0"><span className="block text-xs text-muted">{label}</span><span className="block truncate text-sm" title={value}>{value}</span></span>
              </a></li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1} className="min-w-0">
          <form onSubmit={handleSubmit(send)} noValidate className="card space-y-4 p-5 sm:p-7">
            <div className="grid gap-4 sm:grid-cols-2">{field("name", "Full Name", "text", "name")}{field("email", "Email Address", "email", "email")}</div>
            {field("subject", "Subject")}
            <div>
              <label htmlFor="message" className="mb-1 flex justify-between text-sm font-medium">Message <span className="font-mono text-xs text-muted">{length}/2000</span></label>
              <textarea id="message" rows={6} maxLength={2000} className="field" aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined} {...register("message")} />
              {errors.message && <p id="message-error" className="mt-1 text-sm text-rose-500">{errors.message.message}</p>}
            </div>
            <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] size-px" {...register("website")} />
            <div className="flex flex-wrap gap-3">
              <button type="submit" disabled={isSubmitting} className="btn btn-primary flex-1">
                {isSubmitting ? <><Loader2 size={18} className="animate-spin" /> Sending…</> : <><Send size={18} /> {emailReady ? "Send Message" : "Send via Email App"}</>}
              </button>
              <button type="button" onClick={viaWhatsApp} className="btn btn-whatsapp flex-1"><FaWhatsapp size={19} /> Send via WhatsApp</button>
            </div>
            <div role="status" aria-live="polite">
              {status && (
                <p className={`flex gap-2 rounded-xl border p-3 text-sm ${status.type === "ok" ? "border-emerald-500/50 text-emerald-500" : status.type === "error" ? "border-rose-500/50 text-rose-500" : "border-line text-muted"}`}>
                  {status.type === "error" ? <TriangleAlert size={18} className="shrink-0" /> : <CheckCircle2 size={18} className="shrink-0" />}{status.text}
                </p>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
