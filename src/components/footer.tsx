"use client";
import { useEffect, useState } from "react";
import { ArrowUp, Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";
import { mailtoLink, nav, site, whatsappLink } from "@/config/site";

export function Footer() {
  const links = [
    { Icon: FaGithub, label: "GitHub", href: site.links.github },
    { Icon: FaLinkedinIn, label: "LinkedIn", href: site.links.linkedin },
    { Icon: Mail, label: "Email", href: mailtoLink() },
    { Icon: FaWhatsapp, label: "WhatsApp", href: whatsappLink() },
  ];
  return (
    <footer className="mt-10 border-t border-line pb-24 pt-10">
      <div className="wrap flex flex-col items-center gap-5 text-center">
        <nav aria-label="Footer"><ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-muted">{nav.map((n) => <li key={n.id}><a href={`#${n.id}`} className="hover:text-text">{n.label}</a></li>)}</ul></nav>
        <ul className="flex gap-3">{links.map(({ Icon, label, href }) => <li key={label}><a href={href} aria-label={label} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="card lift grid size-10 place-items-center !rounded-full"><Icon size={17} /></a></li>)}</ul>
        <p className="text-sm text-muted">Designed and Developed by <span className="font-semibold text-text">{site.name}</span><br />© <span suppressHydrationWarning>{new Date().getFullYear()}</span></p>
      </div>
    </footer>
  );
}

export function FloatingActions() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(scrollY > 600);
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  return (
    <div className="fixed bottom-4 right-4 z-30 flex flex-col gap-3">
      {scrolled && <button type="button" onClick={() => window.scrollTo({ top: 0 })} aria-label="Back to top" className="grid size-12 cursor-pointer place-items-center rounded-full border border-line bg-solid shadow-lg"><ArrowUp size={20} /></button>}
      <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="btn-whatsapp grid size-12 place-items-center rounded-full shadow-lg"><FaWhatsapp size={26} /></a>
    </div>
  );
}
