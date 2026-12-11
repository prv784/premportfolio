"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Pause, Play } from "lucide-react";
import { useBest } from "./shared";

const N = 17;
type P = [number, number];
const dirs: Record<string, P> = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], w: [0, -1], s: [0, 1], a: [-1, 0], d: [1, 0] };
const same = (a: P, b: P) => a[0] === b[0] && a[1] === b[1];
const freeCell = (snake: P[]): P => {
  let p: P;
  do p = [Math.floor(Math.random() * N), Math.floor(Math.random() * N)];
  while (snake.some((s) => same(s, p)));
  return p;
};
const start = () => ({ snake: [[8, 8], [7, 8], [6, 8]] as P[], food: [12, 8] as P, over: false });

export default function Snake() {
  const [g, setG] = useState(start);
  const [running, setRunning] = useState(false);
  const dir = useRef<P>([1, 0]);
  const moved = useRef<P>([1, 0]);
  const [best, submit] = useBest("snake");
  const score = g.snake.length - 3;

  const turn = useCallback((d: P) => {
    if (d[0] !== -moved.current[0] || d[1] !== -moved.current[1]) dir.current = d;
  }, []);

  useEffect(() => {
    if (!running || g.over) return;
    const t = setTimeout(() => {
      const d = (moved.current = dir.current);
      const head: P = [g.snake[0][0] + d[0], g.snake[0][1] + d[1]];
      const eats = same(head, g.food);
      const body = eats ? g.snake : g.snake.slice(0, -1);
      if (head[0] < 0 || head[1] < 0 || head[0] >= N || head[1] >= N || body.some((s) => same(s, head))) {
        submit(score);
        setRunning(false);
        setG({ ...g, over: true });
        return;
      }
      const snake = [head, ...body];
      if (eats) submit(score + 1);
      setG({ snake, food: eats ? freeCell(snake) : g.food, over: false });
    }, Math.max(80, 160 - score * 4));
    return () => clearTimeout(t);
  }, [g, running, score, submit]);

  function toggle() {
    if (g.over) { setG(start()); dir.current = moved.current = [1, 0]; setRunning(true); }
    else setRunning(!running);
  }

  const pad: [string, typeof ArrowUp, string][] = [["ArrowUp", ArrowUp, "col-start-2"], ["ArrowLeft", ArrowLeft, "col-start-1"], ["ArrowDown", ArrowDown, ""], ["ArrowRight", ArrowRight, ""]];

  return (
    <div className="mx-auto max-w-sm text-center" onKeyDown={(e) => { const d = dirs[e.key]; if (d) { e.preventDefault(); turn(d); setRunning(!g.over); } }}>
      <p className="mb-3 font-mono text-sm">Score {score} · Best {best}{g.over && " · Game over"}</p>
      <div tabIndex={0} role="application" aria-label="Snake board. Use arrow keys or W A S D." className="grid aspect-square w-full overflow-hidden rounded-xl border border-line bg-solid" style={{ gridTemplateColumns: `repeat(${N},1fr)`, gridTemplateRows: `repeat(${N},1fr)` }}>
        {g.snake.map((s, i) => <span key={i} className={i ? "m-px rounded-sm bg-purple-500" : "m-px rounded-sm bg-fuchsia-500"} style={{ gridColumn: s[0] + 1, gridRow: s[1] + 1 }} />)}
        <span className="m-0.5 rounded-full bg-rose-500" style={{ gridColumn: g.food[0] + 1, gridRow: g.food[1] + 1 }} />
      </div>
      <button type="button" className="btn btn-primary my-3" onClick={toggle}>{running ? <><Pause size={16} />Pause</> : <><Play size={16} />{g.over ? "Play again" : "Start"}</>}</button>
      <div className="mx-auto grid w-40 grid-cols-3 gap-2 touch-manipulation">
        {pad.map(([k, I, c]) => <button key={k} type="button" aria-label={k.replace("Arrow", "Move ")} className={`btn btn-ghost !p-3 ${c}`} onClick={() => { turn(dirs[k]); setRunning(!g.over); }}><I size={18} /></button>)}
      </div>
      <p className="mt-3 text-xs text-muted">Keyboard: click the board, then use arrows or WASD.</p>
    </div>
  );
}
