"use client";
import Image from "next/image";
import { useState } from "react";
import { Award, ExternalLink, FileText, ShieldCheck } from "lucide-react";
import type { Certificate } from "@/data/certificates";
import { Modal, Section } from "./ui";

export type CertificateItem = Certificate & { file: string | null; image: string | null };

export function Certificates({ items }: { items: CertificateItem[] }) {
  const [group, setGroup] = useState("All");
  const [all, setAll] = useState(false);
  const [open, setOpen] = useState<CertificateItem | null>(null);
  const groups = ["All", ...new Set(items.map((c) => c.group))];
  const list = items.filter((c) => group === "All" || c.group === group);
  // cards with a preview image first
  const sorted = [...list].sort((a, b) => Number(!!b.image) - Number(!!a.image));
  const shown = all ? sorted : sorted.slice(0, 9);

  return (
    <Section id="certificates" title="Certificates" intro={`${items.length} certificates across computer science, databases, AI and more. Select a card to view or verify it.`}>
      <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Filter certificates">
        {groups.map((g) => <button key={g} type="button" className="pill" aria-pressed={group === g} onClick={() => { setGroup(g); setAll(false); }}>{g} ({g === "All" ? items.length : items.filter((c) => c.group === g).length})</button>)}
      </div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((c) => (
          <li key={c.id} className="min-w-0">
            <button type="button" onClick={() => setOpen(c)} className="card lift flex h-full w-full cursor-pointer flex-col overflow-hidden text-left">
              <span className="relative block aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-purple-500/10 to-fuchsia-500/10">
                {c.image
                  ? <Image src={c.image} alt="" fill sizes="(max-width: 640px) 100vw, 390px" className="object-contain p-2" />
                  : <span className="grid size-full place-content-center justify-items-center gap-2 p-4 text-center"><Award size={34} className="text-purple" /><span className="font-display font-bold">{c.issuer}</span></span>}
              </span>
              <span className="flex flex-1 flex-col gap-1 p-4">
                <span className="font-semibold leading-snug">{c.title}</span>
                <span className="text-sm text-muted">{[c.issuer, c.date].filter(Boolean).join(" · ")}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      {list.length > 9 && <button type="button" className="btn btn-ghost mt-6" onClick={() => setAll(!all)}>{all ? "Show fewer" : `Show all ${list.length}`}</button>}
      <Modal open={!!open} onClose={() => setOpen(null)} title={open?.title ?? ""}>
        {open && (
          <div className="space-y-4">
            {open.image && <div className="relative aspect-[4/3] w-full"><Image src={open.image} alt={`${open.title} certificate`} fill sizes="720px" className="object-contain" /></div>}
            <p className="text-muted">{[open.issuer, open.date, open.note].filter(Boolean).join(" · ")}</p>
            <div className="flex flex-wrap gap-2">
              {open.file && <a className="btn btn-primary" href={open.file} target="_blank" rel="noopener noreferrer"><FileText size={17} /> View certificate</a>}
              {open.verify && <a className="btn btn-ghost" href={open.verify} target="_blank" rel="noopener noreferrer"><ShieldCheck size={17} /> Verify <ExternalLink size={14} /></a>}
              {!open.file && !open.verify && <p className="text-sm text-muted">A copy of this certificate is available on request.</p>}
            </div>
          </div>
        )}
      </Modal>
    </Section>
  );
}
