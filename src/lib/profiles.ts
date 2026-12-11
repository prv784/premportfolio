import "server-only";
import { site } from "@/config/site";
import { repoSnapshot } from "@/data/repos";

const REVALIDATE = 60 * 60; // refresh live data hourly

async function getJson<T>(url: string, init: RequestInit = {}): Promise<T | null> {
  try {
    const res = await fetch(url, {
      ...init,
      headers: { "User-Agent": "prem-portfolio", Accept: "application/json", ...init.headers },
      signal: AbortSignal.timeout(8000),
      next: { revalidate: REVALIDATE },
    });
    return res.ok ? ((await res.json()) as T) : null;
  } catch {
    return null;
  }
}

export type Repo = { name: string; url: string; description: string | null; language: string | null; stars: number; pushed: string };
export type GitHubData = {
  live: boolean;
  repos: Repo[];
  publicRepos: number;
  followers: number | null;
  contributions: { total: number; days: { date: string; count: number; level: number }[] } | null;
};

export async function getGitHub(): Promise<GitHubData> {
  const user = site.handles.github;
  const auth: Record<string, string> = process.env.GITHUB_TOKEN
    ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
    : {};

  const [profile, repos, contrib] = await Promise.all([
    getJson<{ public_repos: number; followers: number }>(`https://api.github.com/users/${user}`, { headers: auth }),
    getJson<{ name: string; html_url: string; description: string | null; language: string | null; stargazers_count: number; pushed_at: string; fork: boolean }[]>(
      `https://api.github.com/users/${user}/repos?per_page=100&sort=pushed`,
      { headers: auth },
    ),
    getJson<{ total: Record<string, number>; contributions: { date: string; count: number; level: number }[] }>(
      `https://github-contributions-api.jogruber.de/v4/${user}?y=last`,
    ),
  ]);

  const list: Repo[] = repos
    ? repos
        .filter((r) => !r.fork)
        .map((r) => ({ name: r.name, url: r.html_url, description: r.description, language: r.language, stars: r.stargazers_count, pushed: r.pushed_at.slice(0, 10) }))
    : repoSnapshot.map(([name, pushed, language]) => ({ name, pushed, language, url: `${site.links.github}/${name}`, description: null, stars: 0 }));

  return {
    live: Boolean(repos),
    repos: list,
    publicRepos: profile?.public_repos ?? list.length,
    followers: profile?.followers ?? null,
    contributions: contrib?.contributions?.length
      ? { total: contrib.total?.lastYear ?? contrib.contributions.reduce((a, d) => a + d.count, 0), days: contrib.contributions }
      : null,
  };
}

export type LeetCodeData = {
  solved: { all: number; easy: number; medium: number; hard: number };
  activeDays: number;
  streak: number;
  badges: string[];
  recent: { title: string; url: string; date: string }[];
} | null;

export async function getLeetCode(): Promise<LeetCodeData> {
  const query = `query($u:String!){
    matchedUser(username:$u){
      submitStatsGlobal{acSubmissionNum{difficulty count}}
      userCalendar{streak totalActiveDays}
      badges{displayName}
    }
    recentAcSubmissionList(username:$u,limit:10){title titleSlug timestamp}
  }`;
  const json = await getJson<{
    data?: {
      matchedUser: null | {
        submitStatsGlobal: { acSubmissionNum: { difficulty: string; count: number }[] };
        userCalendar: { streak: number; totalActiveDays: number };
        badges: { displayName: string }[];
      };
      recentAcSubmissionList: { title: string; titleSlug: string; timestamp: string }[] | null;
    };
  }>("https://leetcode.com/graphql", {
    method: "POST",
    headers: { "Content-Type": "application/json", Referer: "https://leetcode.com" },
    body: JSON.stringify({ query, variables: { u: site.handles.leetcode } }),
  });

  const user = json?.data?.matchedUser;
  if (!user) return null;
  const count = (d: string) => user.submitStatsGlobal.acSubmissionNum.find((x) => x.difficulty === d)?.count ?? 0;
  return {
    solved: { all: count("All"), easy: count("Easy"), medium: count("Medium"), hard: count("Hard") },
    activeDays: user.userCalendar.totalActiveDays,
    streak: user.userCalendar.streak,
    badges: user.badges.map((b) => b.displayName),
    recent: (json?.data?.recentAcSubmissionList ?? []).map((s) => ({
      title: s.title,
      url: `https://leetcode.com/problems/${s.titleSlug}/`,
      date: new Date(Number(s.timestamp) * 1000).toISOString().slice(0, 10),
    })),
  };
}

export type HackerRankData = {
  live: boolean;
  badges: { name: string; stars: number; solved: number | null }[];
  recent: { name: string; url: string }[];
};

export async function getHackerRank(): Promise<HackerRankData> {
  const user = site.handles.hackerrank;
  const base = `https://www.hackerrank.com/rest/hackers/${user}`;
  const [badges, recent] = await Promise.all([
    getJson<{ models?: { badge_name: string; stars: number; solved?: number }[] }>(`${base}/badges`),
    getJson<{ models?: { name: string; url: string }[] }>(`${base}/recent_challenges?limit=10&response_version=v2`),
  ]);
  const earned = badges?.models?.filter((b) => b.stars > 0) ?? [];
  return {
    live: earned.length > 0,
    badges: earned.length
      ? earned.map((b) => ({ name: b.badge_name, stars: b.stars, solved: b.solved ?? null }))
      : // from the résumé; replaced by live badges when HackerRank responds
        [
          { name: "Java", stars: 5, solved: null },
          { name: "SQL", stars: 5, solved: null },
          { name: "Python", stars: 4, solved: null },
        ],
    recent: (recent?.models ?? []).map((c) => ({ name: c.name, url: new URL(c.url, "https://www.hackerrank.com").href })),
  };
}
