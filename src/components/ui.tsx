"use client";
import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { X } from "lucide-react";

export function Reveal({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.5, delay }}>
      {children}
    </motion.div>
  );
}

export function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="wrap py-16 md:py-24">
      <Reveal className="mx-auto mb-12 max-w-2xl text-center">
        <h2 id={`${id}-title`} className="text-3xl font-bold md:text-5xl">{title}</h2>
        <div className="mx-auto mt-4 h-1 w-14 rounded-full bg-purple" />
        {intro && <p className="mt-4 text-muted">{intro}</p>}
      </Reveal>
      {children}
    </section>
  );
}

/** Native <dialog>: focus trapping and Escape come for free. */
export function Modal({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);
  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => e.target === ref.current && onClose()} aria-label={title}
      className="m-auto max-h-[90dvh] w-[min(46rem,calc(100%-1.5rem))] rounded-3xl border border-line bg-solid p-0 text-text backdrop:bg-black/70 backdrop:backdrop-blur-sm">
      {open && (
        <div className="p-5 sm:p-8">
          <div className="mb-4 flex items-start justify-between gap-4">
            <h3 className="text-2xl font-bold">{title}</h3>
            <button type="button" onClick={onClose} className="btn btn-ghost !p-2" aria-label="Close"><X size={18} /></button>
          </div>
          {children}
        </div>
      )}
    </dialog>
  );
}
