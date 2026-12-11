"use client";
import { useEffect, useState } from "react";
import { Bug } from "lucide-react";
import { useBest } from "./shared";

export default function BugSmash() {
  const [time, setTime] = useState(0);
  const [score, setScore] = useState(0);
  const [bug, setBug] = useState(-1);
  const [best, submit] = useBest("bugs");
  const playing = time > 0;

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setTime((x) => x - 1), 1000);
    return () => clearTimeout(t);
  }, [time, playing]);

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setBug((b) => (b + 1 + Math.floor(Math.random() * 8)) % 9), Math.max(500, 950 - score * 15));
    return () => clearTimeout(t);
  }, [bug, playing, score]);

  function hit(i: number) {
    if (!playing || i !== bug) return;
    submit(score + 1);
    setScore(score + 1);
    setBug((i + 1 + Math.floor(Math.random() * 8)) % 9);
  }

  return (
    <div className="mx-auto max-w-sm text-center">
      <p className="mb-3 font-mono text-sm">Time {time}s · Fixed {score} · Best {best}</p>
      <div className="grid grid-cols-3 gap-3">
        {Array.from({ length: 9 }, (_, i) => (
          <button key={i} type="button" onPointerDown={() => hit(i)} onClick={(e) => e.detail === 0 && hit(i)} aria-label={playing && bug === i ? `Bug in cell ${i + 1}` : `Cell ${i + 1}`} className="grid aspect-square cursor-pointer touch-manipulation place-items-center rounded-2xl border border-line bg-solid">
            {playing && bug === i && <Bug size={40} className="text-rose-500" />}
          </button>
        ))}
      </div>
      <button type="button" className="btn btn-primary mt-4" disabled={playing} onClick={() => { setScore(0); setTime(30); setBug(4); }}>{playing ? "Squash the bugs!" : "Start 30s round"}</button>
    </div>
  );
}
