"use client";
import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

export function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!seen || reduce || !ref.current) return;
    const c = animate(0, to, { duration: 1.2, onUpdate: (v) => { if (ref.current) ref.current.textContent = Math.round(v) + suffix; } });
    return () => c.stop();
  }, [seen, to, suffix, reduce]);
  // server-rendered with the real value, so it is correct even without JavaScript
  return <span ref={ref}>{to + suffix}</span>;
}
