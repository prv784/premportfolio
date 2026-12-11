"use client";
import { useRef, useState } from "react";
import { projects } from "@/data/projects";
import { site, whatsappLink } from "@/config/site";

const commands: Record<string, () => string> = {
  help: () => "about · skills · projects · github · resume · contact · play · whatsapp · clear",
  whoami: () => `${site.name} — ${site.roles.slice(0, 3).join(", ")}`,
  about: () => `B.Tech CSE at Lovely Professional University, CGPA ${site.cgpa}. Based in ${site.location}.`,
  skills: () => "Java, Spring Boot, JavaScript, React, Node.js, Express, MongoDB, MySQL, PostgreSQL",
  projects: () => projects.map((p) => `• ${p.title}: ${p.category}`).join("\n"),
  github: () => site.links.github,
  contact: () => `${site.email}\nType "whatsapp" to chat.`,
};
const jumps: Record<string, string> = { resume: "resume", play: "play" };

export function Terminal() {
  const [lines, setLines] = useState<{ cmd?: string; out: string }[]>([
    { cmd: "whoami", out: commands.whoami() },
    { out: 'Type "help" and press Enter, or tap a command below.' },
  ]);
  const [value, setValue] = useState("");
  const box = useRef<HTMLDivElement>(null);

  function run(raw: string) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    setValue("");
    if (cmd === "clear") return setLines([]);
    let out = commands[cmd]?.() ?? `command not found: ${cmd}. Try "help".`;
    if (cmd === "whatsapp") { window.open(whatsappLink(), "_blank", "noopener"); out = "Opening WhatsApp…"; }
    if (jumps[cmd]) { document.getElementById(jumps[cmd])?.scrollIntoView(); out = `Jumping to ${cmd}…`; }
    setLines((l) => [...l, { cmd, out }]);
    requestAnimationFrame(() => box.current?.scrollTo({ top: box.current.scrollHeight }));
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-[#0a0f1f] font-mono text-sm text-slate-200 shadow-2xl">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
        <span className="size-3 rounded-full bg-rose-400" /><span className="size-3 rounded-full bg-amber-300" /><span className="size-3 rounded-full bg-emerald-400" />
        <span className="ml-2 text-xs text-slate-400">prem@portfolio: ~</span>
      </div>
      <div ref={box} className="h-72 overflow-y-auto p-4" aria-live="polite">
        {lines.map((l, i) => (
          <div key={i} className="mb-2">
            {l.cmd && <p><span className="text-emerald-400">$</span> {l.cmd}</p>}
            <p className="whitespace-pre-wrap break-words text-slate-400">{l.out}</p>
          </div>
        ))}
        <form onSubmit={(e) => { e.preventDefault(); run(value); }} className="flex gap-2">
          <span className="text-emerald-400">$</span>
          <input value={value} onChange={(e) => setValue(e.target.value)} className="min-w-0 flex-1 bg-transparent text-base sm:text-sm" aria-label="Terminal command" autoComplete="off" autoCapitalize="none" spellCheck={false} />
        </form>
      </div>
      <div className="flex flex-wrap gap-2 border-t border-white/10 p-3">
        {["help", "projects", "skills", "contact"].map((c) => (
          <button key={c} type="button" onClick={() => run(c)} className="rounded-md border border-white/15 px-2.5 py-1 text-xs hover:bg-white/10">{c}</button>
        ))}
      </div>
    </div>
  );
}
