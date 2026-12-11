"use client";
import { useState } from "react";
import { Search, Star } from "lucide-react";
import type { Repo } from "@/lib/profiles";

export function RepoList({ repos }: { repos: Repo[] }) {
  const [q, setQ] = useState("");
  const [all, setAll] = useState(false);
  const found = repos.filter((r) => `${r.name} ${r.language ?? ""} ${r.description ?? ""}`.toLowerCase().includes(q.toLowerCase()));
  const shown = all || q ? found : found.slice(0, 9);
  return (
    <div>
      <label className="relative mb-4 block max-w-sm">
        <span className="sr-only">Search repositories</span>
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
        <input className="field !pl-9" placeholder="Search repositories or language" value={q} onChange={(e) => setQ(e.target.value)} />
      </label>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((r) => (
          <li key={r.name} className="min-w-0">
            <a href={r.url} target="_blank" rel="noopener noreferrer" className="lift block h-full rounded-xl border border-line p-3">
              <span className="block truncate font-semibold">{r.name}</span>
              {r.description && <span className="line-clamp-2 text-sm text-muted">{r.description}</span>}
              <span className="mt-1 flex flex-wrap gap-3 font-mono text-xs text-muted">
                {r.language && <span className="text-cyan">{r.language}</span>}
                {r.stars > 0 && <span className="flex items-center gap-1"><Star size={12} />{r.stars}</span>}
                <span>updated {r.pushed}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      {!found.length && <p className="text-sm text-muted">No repository matches “{q}”.</p>}
      {!q && repos.length > 9 && <button type="button" className="btn btn-ghost mt-4" onClick={() => setAll(!all)}>{all ? "Show fewer" : `Show all ${repos.length} repositories`}</button>}
    </div>
  );
}
