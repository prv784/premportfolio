"use client";
import { useEffect, useState } from "react";
import { SiJavascript, SiMongodb, SiOpenjdk, SiPython, SiReact, SiSpringboot, SiGit, SiNodedotjs } from "react-icons/si";
import { shuffle, useBest } from "./shared";

const icons = { Java: SiOpenjdk, React: SiReact, Node: SiNodedotjs, Mongo: SiMongodb, Spring: SiSpringboot, Python: SiPython, JavaScript: SiJavascript, Git: SiGit };
type Key = keyof typeof icons;
const deal = () => shuffle([...Object.keys(icons), ...Object.keys(icons)] as Key[]);

export default function Memory() {
  // safe to shuffle here: this component only ever renders in the browser
  const [cards, setCards] = useState(deal);
  const [open, setOpen] = useState<number[]>([]);
  const [done, setDone] = useState<Key[]>([]);
  const [moves, setMoves] = useState(0);
  const [best, submit] = useBest("memory", true);
  const won = done.length === cards.length / 2;

  useEffect(() => {
    if (open.length !== 2) return;
    const t = setTimeout(() => {
      if (cards[open[0]] === cards[open[1]]) {
        if (done.length + 1 === cards.length / 2) submit(moves);
        setDone((d) => [...d, cards[open[0]]]);
      }
      setOpen([]);
    }, 650);
    return () => clearTimeout(t);
  }, [open, cards, done, moves, submit]);

  function flip(i: number) {
    if (open.length === 2 || open.includes(i) || done.includes(cards[i])) return;
    if (open.length === 1) setMoves((m) => m + 1);
    setOpen([...open, i]);
  }

  return (
    <div className="mx-auto max-w-sm text-center">
      <p className="mb-3 font-mono text-sm" role="status">Moves {moves} · Best {best || "—"}{won && " · You won!"}</p>
      <div className="grid grid-cols-4 gap-2">
        {cards.map((c, i) => {
          const up = open.includes(i) || done.includes(c);
          const I = icons[c];
          return (
            <button key={i} type="button" onClick={() => flip(i)} aria-label={up ? c : `Hidden card ${i + 1}`} className={`grid aspect-square cursor-pointer place-items-center rounded-xl border border-line transition ${up ? "bg-solid text-cyan" : "bg-gradient-to-br from-purple-600 to-fuchsia-600 text-white"}`}>
              {up ? <I size={30} /> : <span className="font-mono text-lg">?</span>}
            </button>
          );
        })}
      </div>
      <button type="button" className="btn btn-ghost mt-4" onClick={() => { setCards(deal()); setOpen([]); setDone([]); setMoves(0); }}>New game</button>
    </div>
  );
}
