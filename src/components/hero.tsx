"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { Download, Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";
import { mailtoLink, site, whatsappLink } from "@/config/site";

function Typing() {
  const reduce = useReducedMotion();
  const [s, setS] = useState({ role: 0, len: site.roles[0].length, deleting: false });
  useEffect(() => {
    if (reduce) return;
    const word = site.roles[s.role];
    const full = !s.deleting && s.len === word.length;
    const t = setTimeout(() => {
      setS((p) => {
        if (full) return { ...p, deleting: true };
        if (p.deleting && p.len === 0) return { role: (p.role + 1) % site.roles.length, len: 0, deleting: false };
        return { ...p, len: p.len + (p.deleting ? -1 : 1) };
      });
    }, full ? 1600 : s.deleting ? 35 : 75);
    return () => clearTimeout(t);
  }, [s, reduce]);
  return (
    <>
      <span className="sr-only">{site.roles.join(", ")}</span>
      <span aria-hidden="true" className="font-semibold text-text underline decoration-purple decoration-2 underline-offset-4">{site.roles[s.role].slice(0, s.len)}</span>
      <span aria-hidden="true" className="animate-pulse text-purple">|</span>
    </>
  );
}

export function Hero({ photo, stats }: { photo: string | null; stats: [value: string, label: string][] }) {
  const socials = [
    { href: site.links.github, label: "GitHub", Icon: FaGithub },
    { href: site.links.linkedin, label: "LinkedIn", Icon: FaLinkedinIn },
    { href: mailtoLink(), label: "Email", Icon: Mail },
    { href: whatsappLink(), label: "WhatsApp", Icon: FaWhatsapp },
  ];
  return (
    <div id="home" className="hero-bg">
      <div className="wrap grid items-center gap-10 py-10 lg:min-h-[calc(100dvh-5rem)] lg:grid-cols-[1.2fr_1fr] lg:py-12">
        <div className="min-w-0">
          <p className="chip mb-5 bg-solid !text-sm"><span className="size-2 rounded-full bg-emerald-500" />Open to Opportunities</p>
          <h1 className="text-[2.5rem] font-semibold leading-[1.12] sm:text-6xl xl:text-[4rem]">
            Hello, I&apos;m<br /><span className="whitespace-nowrap max-sm:whitespace-normal">Prem Ranjan Verma</span>
          </h1>
          <p className="mt-5 min-h-14 text-lg text-muted">I&apos;m a <Typing /><br />B.Tech CSE student at LPU, based in {site.location}.</p>
          <p className="mt-2 max-w-xl text-muted">I build modern web applications and practical software solutions. I enjoy solving problems, exploring new technologies, and turning ideas into real-world products.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#contact" className="btn btn-primary">Say Hello!</a>
            <a href="#projects" className="btn btn-ghost">Explore My Work</a>
            <a href={site.resume} download className="btn btn-ghost"><Download size={18} /> Download Resume</a>
          </div>
          <ul className="mt-5 flex gap-3">
            {socials.map(({ href, label, Icon }) => (
              <li key={label}><a href={href} aria-label={label} title={label} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="card lift grid size-11 place-items-center !rounded-full hover:text-purple"><Icon size={19} /></a></li>
            ))}
          </ul>
          <dl className="card mt-8 grid max-w-xl grid-cols-3 divide-x divide-line py-5 text-center">
            {stats.map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse justify-end px-2">
                <dt className="text-xs text-muted sm:text-sm">{label}</dt>
                <dd className="text-2xl font-semibold sm:text-3xl">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="card relative mx-auto aspect-[738/1000] w-full max-w-[27rem] overflow-hidden !rounded-3xl bg-[#e3e3e5] max-lg:row-start-1">
          {photo ? (
            <Image src={photo} alt={`Portrait of ${site.name}`} fill preload sizes="(max-width: 480px) 90vw, 432px" className="object-cover object-top" />
          ) : (
            <span className="grid size-full place-content-center text-8xl font-bold text-purple-700">PRV</span>
          )}
        </div>
      </div>
    </div>
  );
}
