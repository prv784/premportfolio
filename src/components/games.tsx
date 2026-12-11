"use client";
import dynamic from "next/dynamic";
import { useState } from "react";
import { Section } from "./ui";

const loading = () => <p className="py-16 text-center text-muted">Loading game…</p>;
// each game is downloaded only when it is picked
const games = {
  Snake: dynamic(() => import("./games/snake"), { ssr: false, loading }),
  "Memory Match": dynamic(() => import("./games/memory"), { ssr: false, loading }),
  "Bug Smash": dynamic(() => import("./games/bug-smash"), { ssr: false, loading }),
  "Tic-Tac-Toe": dynamic(() => import("./games/tic-tac-toe"), { ssr: false, loading }),
  "Code Typing": dynamic(() => import("./games/typing"), { ssr: false, loading }),
};
type Name = keyof typeof games;

export function Games() {
  const [active, setActive] = useState<Name | null>(null);
  const Game = active ? games[active] : null;
  return (
    <Section id="play" title="Take a Break and Play" intro="Five small games I added for fun. Best scores are saved in your browser.">
      <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label="Choose a game">
        {(Object.keys(games) as Name[]).map((n) => <button key={n} type="button" className="pill" aria-pressed={active === n} onClick={() => setActive(n)}>{n}</button>)}
      </div>
      <div className="card grid min-h-72 content-center p-4 sm:p-8">
        {Game ? <Game key={active} /> : <p className="text-center text-muted">Pick a game above to start.</p>}
      </div>
    </Section>
  );
}
