"use client";
import { useCallback, useSyncExternalStore } from "react";

const listeners = new Set<() => void>();
const read = (key: string) => {
  try { return Number(localStorage.getItem(key)) || 0; } catch { return 0; }
};

/** Best score kept in this visitor's browser. */
export function useBest(game: string, lowerIsBetter = false) {
  const key = `prv-best-${game}`;
  const best = useSyncExternalStore(
    (cb) => { listeners.add(cb); return () => { listeners.delete(cb); }; },
    () => read(key),
    () => 0,
  );
  const submit = useCallback((score: number) => {
    const prev = read(key);
    if (score <= 0 || (prev && (lowerIsBetter ? score >= prev : score <= prev))) return;
    try { localStorage.setItem(key, String(score)); } catch {}
    listeners.forEach((l) => l());
  }, [key, lowerIsBetter]);
  return [best, submit] as const;
}

export const shuffle = <T,>(items: T[]) => {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
