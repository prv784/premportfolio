"use client";
import { useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";
import { nav, site } from "@/config/site";

const subscribe = () => () => {};

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  const dark = mounted && resolvedTheme === "dark";
  return (
    <button type="button" className="btn btn-ghost !p-2.5" onClick={() => setTheme(dark ? "light" : "dark")} aria-label={`Switch to ${dark ? "light" : "dark"} mode`}>
      {dark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}

export function Navbar() {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const atBottom = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
      let current = "";
      for (const { id } of nav) if ((document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < innerHeight * 0.4) current = id;
      setActive(atBottom ? "contact" : current);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  /** Close the menu first: scrolling while it animates out gets cancelled by the browser. */
  function go(e: React.MouseEvent, id: string) {
    e.preventDefault();
    setOpen(false);
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView();
      history.pushState(null, "", `#${id}`);
    }, 350);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-solid/95 backdrop-blur">
      <nav aria-label="Main" className="wrap !max-w-[82rem] flex h-20 items-center justify-between gap-3">
        <a href="#home" className="flex items-center gap-2.5 whitespace-nowrap text-2xl font-bold">
          <span className="grid size-11 place-items-center rounded-full bg-[#9333ea] text-lg font-medium text-white" aria-hidden="true">{site.firstName[0]}</span>
          {site.firstName}<span className="sr-only">, {site.name}, back to top</span>
        </a>
        <ul className="ml-auto hidden items-center xl:flex">
          {[{ id: "home", label: "Home" }, ...nav.filter((n) => n.id !== "contact")].map((n) => {
            const on = n.id === "home" ? !active : active === n.id;
            return (
              <li key={n.id}>
                <a href={`#${n.id}`} aria-current={on ? "location" : undefined} className={`relative block px-2.5 py-2 text-[0.9rem] font-medium ${on ? "text-purple" : "text-muted hover:text-text"}`}>
                  {on && <motion.span layoutId="nav-line" className="absolute inset-x-2.5 bottom-0 h-0.5 rounded-full bg-purple" />}
                  {n.label}
                </a>
              </li>
            );
          })}
        </ul>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a href="#contact" aria-current={active === "contact" ? "location" : undefined} className="btn btn-primary !hidden sm:!inline-flex aria-[current]:ring-4 aria-[current]:ring-purple-500/30">Contact</a>
          <button type="button" className="btn btn-ghost !p-2.5 xl:!hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label="Menu">
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul id="mobile-menu" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto border-y border-line bg-solid xl:hidden">
            {[{ id: "home", label: "Home" }, ...nav].map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} onClick={(e) => go(e, n.id)} className={`wrap block py-3 ${active === n.id ? "gradient-text font-semibold" : ""}`}>{n.label}</a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
