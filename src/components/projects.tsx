"use client";
import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, ExternalLink, Info, Star } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { projects, type Project } from "@/data/projects";
import { Modal, Section } from "./ui";

const filters = ["All", "React.js", "Node.js", "Spring Boot", "MongoDB", "PostgreSQL", "PHP"];

function Cover({ p, featured }: { p: Project; featured?: boolean }) {
  return (
    <div className={`relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-purple-900 via-purple-800 to-fuchsia-900 ${featured ? "!aspect-[1280/660] lg:m-6 lg:self-center lg:rounded-2xl lg:border lg:border-line" : ""}`}>
      {p.image ? (
        <Image src={p.image} alt={`Screenshot of ${p.title}`} fill sizes="(max-width: 1024px) 100vw, 640px" className="object-cover object-top transition duration-500 group-hover:scale-[1.04]" />
      ) : (
        <div className="grid size-full place-content-center p-6 text-center text-white">
          <span className="font-display text-3xl font-bold">{p.title}</span>
          <span className="mt-1 font-mono text-xs text-purple-200">{p.tech.slice(0, 3).join(" · ")}</span>
        </div>
      )}
    </div>
  );
}

function Actions({ p, onDetails }: { p: Project; onDetails?: () => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {p.demo && <a className="btn btn-primary !py-2 text-sm" href={p.demo} target="_blank" rel="noopener noreferrer"><ExternalLink size={16} /> Live Demo<span className="sr-only"> of {p.title}</span></a>}
      <a className="btn btn-ghost !py-2 text-sm" href={p.github} target="_blank" rel="noopener noreferrer"><FaGithub size={16} /> GitHub<span className="sr-only"> repository for {p.title}</span></a>
      {onDetails && <button type="button" className="btn btn-ghost !py-2 text-sm" onClick={onDetails}><Info size={16} /> Details<span className="sr-only"> of {p.title}</span></button>}
    </div>
  );
}

export function Projects() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<Project | null>(null);
  const list = projects.filter((p) => filter === "All" || p.tech.includes(filter));

  return (
    <Section id="projects" title="Featured Projects" intro="Applications I have designed and built, from AI-assisted interview prep to data de-duplication.">
      <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Filter projects by technology">
        {filters.map((f) => <button key={f} type="button" className="pill" aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>)}
      </div>
      <motion.ul layout className="grid gap-6 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p) => {
            const hero = p.featured;
            return (
              <motion.li layout key={p.slug} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} className={`min-w-0 ${hero ? "lg:col-span-3" : ""}`}>
                <article className={`card lift group h-full overflow-hidden ${hero ? "grid lg:grid-cols-[1.25fr_1fr]" : "flex flex-col"}`}>
                  <Cover p={p} featured={hero} />
                  <div className={`flex flex-1 flex-col gap-3 p-5 ${hero ? "justify-center md:p-8" : ""}`}>
                    {hero && <p className="chip w-fit !text-amber-500"><Star size={13} /> Best project</p>}
                    <p className="text-xs font-semibold text-cyan">{p.category}</p>
                    <h3 className={`font-bold ${hero ? "text-3xl md:text-4xl" : "text-xl"}`}>{p.title}</h3>
                    <p className="text-sm text-muted">{p.description}</p>
                    <ul className="space-y-1 text-sm">
                      {p.features.slice(0, hero ? 5 : 3).map((f) => <li key={f} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-emerald-500" />{f}</li>)}
                    </ul>
                    <ul className="mb-1 flex flex-wrap gap-1.5">{p.tech.slice(0, hero ? 8 : 5).map((t) => <li key={t} className="chip">{t}</li>)}</ul>
                    <div className="mt-auto"><Actions p={p} onDetails={() => setSelected(p)} /></div>
                  </div>
                </article>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </motion.ul>
      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected?.title ?? ""}>
        {selected && (
          <div className="space-y-4">
            <div className="group overflow-hidden rounded-2xl"><Cover p={selected} /></div>
            <p className="text-muted">{selected.description}</p>
            <h4 className="font-semibold">Key features</h4>
            <ul className="grid gap-1 text-sm sm:grid-cols-2">{selected.features.map((f) => <li key={f} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-emerald-500" />{f}</li>)}</ul>
            <h4 className="font-semibold">Tech stack</h4>
            <ul className="flex flex-wrap gap-1.5">{selected.tech.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
            <Actions p={selected} />
          </div>
        )}
      </Modal>
    </Section>
  );
}
