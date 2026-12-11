import { Award, Flame, Trophy, Star, BookOpen, Code } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { SiHackerrank, SiLeetcode } from "react-icons/si";
import { getGitHub, getHackerRank, getLeetCode } from "@/lib/profiles";
import { site } from "@/config/site";
import { Reveal, Section } from "./ui";
import { CountUp } from "./count-up";
import { RepoList } from "./repo-list";

const highlights = [
  { Icon: Flame, title: "LeetCode 50-Day Badge", text: "Consistent daily practice" },
  { Icon: Flame, title: "LeetCode 100-Day Badge", text: "100 days of problem solving" },
  { Icon: Star, title: "HackerRank 5★ Java", text: "Top badge level" },
  { Icon: Star, title: "HackerRank 5★ SQL", text: "Top badge level" },
  { Icon: Trophy, title: "Code-A-Haunt Hackathon", text: "Cleared two competitive coding rounds" },
  { Icon: BookOpen, title: "Data Structures: Deep Dive Using C", text: "Completed through E-Box" },
];

function Source({ live }: { live: boolean }) {
  return <span className={`chip ${live ? "!text-emerald-500" : ""}`}>{live ? "● Live data" : "Saved summary"}</span>;
}

function Head({ Icon, name, href, live }: { Icon: React.ComponentType<{ size?: number }>; name: string; href: string; live: boolean }) {
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
      <a href={href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 font-display text-xl font-bold hover:text-blue"><Icon size={22} />{name} ↗</a>
      <Source live={live} />
    </div>
  );
}

export async function Achievements() {
  const [gh, lc, hr] = await Promise.all([getGitHub(), getLeetCode(), getHackerRank()]);
  const levels = ["bg-line", "bg-purple-200 dark:bg-purple-900", "bg-purple-400", "bg-purple-600", "bg-purple-800 dark:bg-purple-300"];

  return (
    <Section id="achievements" title="Achievements & Coding Profiles" intro="Practice, badges and public code. Profile numbers refresh hourly when each platform is reachable.">
      <ul className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { to: 200, suffix: "+", label: "DSA problems across platforms" },
          { to: 100, suffix: "", label: "Day badge on LeetCode" },
          { to: 5, suffix: "★", label: "Java on HackerRank" },
          { to: gh.publicRepos, suffix: "", label: "Public GitHub repositories" },
        ].map((s) => (
          <li key={s.label} className="card lift p-5">
            <p className="font-display text-4xl font-bold gradient-text"><CountUp to={s.to} suffix={s.suffix} /></p>
            <p className="text-sm text-muted">{s.label}</p>
          </li>
        ))}
      </ul>
      <ul className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {highlights.map(({ Icon, title, text }, i) => (
          <li key={title}><Reveal delay={(i % 3) * 0.08} className="card lift flex h-full gap-3 p-4">
            <Icon className="shrink-0 text-amber-500" />
            <span><span className="block font-semibold">{title}</span><span className="text-sm text-muted">{text}</span></span>
          </Reveal></li>
        ))}
      </ul>

      <div className="grid gap-6 lg:grid-cols-2">
        <Reveal className="card min-w-0 p-5">
          <Head Icon={SiLeetcode} name="LeetCode" href={site.links.leetcode} live={!!lc} />
          {lc ? (
            <div className="space-y-4">
              <dl className="grid grid-cols-4 gap-2 text-center">
                {([["Solved", lc.solved.all], ["Easy", lc.solved.easy], ["Medium", lc.solved.medium], ["Hard", lc.solved.hard]] as const).map(([k, v]) => (
                  <div key={k} className="rounded-xl border border-line p-2"><dd className="text-2xl font-bold">{v}</dd><dt className="text-xs text-muted">{k}</dt></div>
                ))}
              </dl>
              <p className="text-sm text-muted">{lc.activeDays} active days this year · current streak {lc.streak}</p>
              <ul className="flex flex-wrap gap-2">{lc.badges.map((b) => <li key={b} className="chip"><Award size={13} />{b}</li>)}</ul>
              {lc.recent.length > 0 && (<>
                <h4 className="font-semibold">Recently solved</h4>
                <ul className="divide-y divide-line text-sm">{lc.recent.map((r) => <li key={r.url + r.date} className="flex justify-between gap-3 py-1.5"><a className="min-w-0 truncate hover:text-blue" href={r.url} target="_blank" rel="noopener noreferrer">{r.title}</a><span className="shrink-0 font-mono text-xs text-muted">{r.date}</span></li>)}</ul>
              </>)}
            </div>
          ) : (
            <p className="text-sm text-muted">50-Day and 100-Day Badges earned (2026). Open the profile for solved problems and submission history.</p>
          )}
        </Reveal>

        <Reveal delay={0.1} className="card min-w-0 p-5">
          <Head Icon={SiHackerrank} name="HackerRank" href={site.links.hackerrank} live={hr.live} />
          <ul className="grid gap-2 sm:grid-cols-2">
            {hr.badges.map((b) => (
              <li key={b.name} className="flex items-center justify-between gap-2 rounded-xl border border-line p-3">
                <span className="flex min-w-0 items-center gap-2"><Code size={16} className="shrink-0 text-emerald-500" /><span className="truncate">{b.name}</span></span>
                <span className="shrink-0 text-amber-500" aria-label={`${b.stars} stars`}>{"★".repeat(b.stars)}</span>
              </li>
            ))}
          </ul>
          {hr.recent.length > 0 && (<>
            <h4 className="mt-4 font-semibold">Recent challenges</h4>
            <ul className="divide-y divide-line text-sm">{hr.recent.map((c) => <li key={c.url} className="py-1.5"><a href={c.url} target="_blank" rel="noopener noreferrer" className="hover:text-blue">{c.name}</a></li>)}</ul>
          </>)}
        </Reveal>
      </div>

      <Reveal className="card mt-6 min-w-0 p-5">
        <Head Icon={FaGithub} name="GitHub" href={site.links.github} live={gh.live} />
        {gh.contributions && (
          <figure className="mb-5">
            <figcaption className="mb-2 text-sm text-muted">{gh.contributions.total} contributions in the last year</figcaption>
            <div className="overflow-x-auto pb-2" tabIndex={0} role="img" aria-label={`GitHub contribution graph, ${gh.contributions.total} contributions`}>
              <div className="grid w-max grid-flow-col grid-rows-7 gap-[3px]">
                {gh.contributions.days.map((d, i) => <span key={d.date} title={`${d.date}: ${d.count}`} className={`size-2.5 rounded-[3px] ${levels[d.level]}`} style={i === 0 ? { gridRowStart: new Date(d.date).getUTCDay() + 1 } : undefined} />)}
              </div>
            </div>
          </figure>
        )}
        <RepoList repos={gh.repos} />
      </Reveal>
    </Section>
  );
}
