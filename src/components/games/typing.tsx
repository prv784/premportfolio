"use client";
import { useState } from "react";
import { useBest } from "./shared";

const snippets = [
  "public static void main(String[] args) {",
  "const total = items.reduce((sum, i) => sum + i.price, 0);",
  "SELECT name, COUNT(*) FROM orders GROUP BY name;",
  "@GetMapping(\"/api/expenses\")",
  "const [count, setCount] = useState(0);",
  "git commit -m \"fix: handle empty input\"",
];

export default function Typing() {
  const [n, setN] = useState(0);
  const [value, setValue] = useState("");
  const [started, setStarted] = useState<number | null>(null);
  const [wpm, setWpm] = useState<number | null>(null);
  const [best, submit] = useBest("typing");
  const target = snippets[n % snippets.length];

  function type(v: string, now: number) {
    if (wpm !== null) return;
    const begin = started ?? now;
    if (started === null) setStarted(now);
    setValue(v);
    if (v === target) {
      const speed = Math.round(target.length / 5 / (Math.max(now - begin, 1000) / 60000));
      setWpm(speed);
      submit(speed);
    }
  }
  const next = () => { setN(n + 1); setValue(""); setStarted(null); setWpm(null); };

  return (
    <div className="mx-auto max-w-xl space-y-3 text-center">
      <p className="font-mono text-sm" role="status">{wpm === null ? "Type the line exactly. The timer starts on your first key." : `Done: ${wpm} WPM`} · Best {best} WPM</p>
      <p className="rounded-xl border border-line bg-solid p-4 text-left font-mono text-sm sm:text-base" aria-label={`Line to type: ${target}`}>
        {[...target].map((ch, i) => <span key={i} aria-hidden="true" className={i >= value.length ? "text-muted" : value[i] === ch ? "text-emerald-500" : "bg-rose-500/40"}>{ch}</span>)}
      </p>
      <input className="field font-mono" value={value} onChange={(e) => type(e.target.value, e.timeStamp)} onPaste={(e) => e.preventDefault()} aria-label="Type here" autoComplete="off" autoCapitalize="none" autoCorrect="off" spellCheck={false} />
      <button type="button" className="btn btn-ghost" onClick={next}>Next line</button>
    </div>
  );
}
