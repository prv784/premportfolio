"use client";
import { useState } from "react";

type Cell = "X" | "O" | null;
const lines = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
const winner = (b: Cell[]) => lines.find(([a, c, d]) => b[a] && b[a] === b[c] && b[a] === b[d]);

function minimax(b: Cell[], turn: "X" | "O", depth: number): number {
  const w = winner(b);
  if (w) return b[w[0]] === "O" ? 10 - depth : depth - 10;
  if (b.every(Boolean)) return 0;
  const scores: number[] = [];
  b.forEach((c, i) => {
    if (c) return;
    const next = [...b];
    next[i] = turn;
    scores.push(minimax(next, turn === "O" ? "X" : "O", depth + 1));
  });
  return turn === "O" ? Math.max(...scores) : Math.min(...scores);
}

function reply(b: Cell[], hard: boolean) {
  const free = b.flatMap((c, i) => (c ? [] : [i]));
  if (!free.length) return b;
  let move = free[Math.floor(Math.random() * free.length)];
  if (hard || Math.random() < 0.4) {
    let top = -Infinity;
    for (const i of free) {
      const next = [...b];
      next[i] = "O";
      const s = minimax(next, "X", 0);
      if (s > top) { top = s; move = i; }
    }
  }
  const next = [...b];
  next[move] = "O";
  return next;
}

export default function TicTacToe() {
  const [board, setBoard] = useState<Cell[]>(Array(9).fill(null));
  const [hard, setHard] = useState(false);
  const win = winner(board);
  const status = win ? (board[win[0]] === "X" ? "You win!" : "Computer wins.") : board.every(Boolean) ? "Draw." : "Your turn (X)";
  const reset = () => setBoard(Array(9).fill(null));

  function play(i: number) {
    if (board[i] || win) return;
    const next = [...board];
    next[i] = "X";
    setBoard(winner(next) ? next : reply(next, hard));
  }

  return (
    <div className="mx-auto max-w-xs text-center">
      <p className="mb-3 font-mono text-sm" role="status">{status}</p>
      <div className="grid grid-cols-3 gap-2">
        {board.map((c, i) => (
          <button key={i} type="button" onClick={() => play(i)} aria-label={`Cell ${i + 1}: ${c ?? "empty"}`} className={`aspect-square cursor-pointer rounded-xl border bg-solid font-display text-4xl font-bold ${win?.includes(i) ? "border-emerald-500" : "border-line"} ${c === "X" ? "text-cyan" : "text-purple"}`}>{c}</button>
        ))}
      </div>
      <div className="mt-4 flex justify-center gap-2">
        <button type="button" className="pill" aria-pressed={hard} onClick={() => { setHard(!hard); reset(); }}>Unbeatable mode</button>
        <button type="button" className="btn btn-ghost !py-2" onClick={reset}>Restart</button>
      </div>
    </div>
  );
}
