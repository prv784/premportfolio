"use client";
import Image from "next/image";
import { useState } from "react";
import { Download, Eye, ZoomIn } from "lucide-react";
import { site } from "@/config/site";
import { Modal, Reveal, Section } from "./ui";

export function Resume() {
  const [open, setOpen] = useState(false);
  return (
    <Section id="resume" title="Resume">
      <div className="grid items-center gap-8 md:grid-cols-[1.3fr_1fr]">
        <Reveal className="space-y-5">
          <p className="text-lg text-muted">A one-page summary of my skills, projects, training, certificates and education.</p>
          <div className="flex flex-wrap gap-3">
            <a href={site.resume} download className="btn btn-primary"><Download size={18} /> Download Resume</a>
            <a href={site.resume} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><Eye size={18} /> View Resume</a>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <button type="button" onClick={() => setOpen(true)} className="card lift group relative mx-auto block w-full max-w-72 cursor-pointer overflow-hidden bg-white !p-0" aria-label="Preview resume">
            <Image src={site.resumePreview} alt="" width={744} height={1053} sizes="288px" className="h-auto w-full" />
            <span className="absolute inset-0 grid place-content-center bg-black/55 text-white opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100"><ZoomIn size={30} /></span>
          </button>
        </Reveal>
      </div>
      <Modal open={open} onClose={() => setOpen(false)} title="Resume preview">
        <Image src={site.resumePreview} alt={`Resume of ${site.name}`} width={744} height={1053} sizes="720px" className="h-auto w-full rounded-lg bg-white" />
        <a href={site.resume} download className="btn btn-primary mt-4"><Download size={18} /> Download PDF</a>
      </Modal>
    </Section>
  );
}
