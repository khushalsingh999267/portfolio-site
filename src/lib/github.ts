// Build-time GitHub data. Uses the public REST API (and GraphQL for the contribution
// calendar when GITHUB_TOKEN is set, e.g. in GitHub Actions). Falls back to a committed snapshot.
import snapshot from '../data/github-snapshot.json';

export interface Repo { name: string; pushedAt: string; language: string | null; stars: number; private?: boolean }
export interface Day { date: string; count: number }
export interface GitHubData { fetchedAt: string; source: 'live' | 'snapshot'; repos: Repo[]; contributions: { total: number; weeks: Day[][] } | null }

const USER = 'khushalsingh999267';
const FEATURED = new Set([
  'amr-for-beginners', 'clinvar-snakemake-pipeline', 'chipseq-analysis-pipeline',
  'RNA-seq-Analysis-of-Venetoclax-Resistance-in-Mantle-Cell-Lymphoma-HBL-2-Cells',
  'gut-microbiome-and-colon-ageing', 'retail-intelligence-dashboard',
]);

let cache: Promise<GitHubData> | undefined;
export function getGitHubData(): Promise<GitHubData> {
  return (cache ??= load());
}

async function load(): Promise<GitHubData> {
  const token = process.env.GITHUB_TOKEN;
  const headers: Record<string, string> = { Accept: 'application/vnd.github+json', 'User-Agent': 'portfolio-build' };
  if (token) headers.Authorization = `Bearer ${token}`;
  try {
    const res = await fetch(`https://api.github.com/users/${USER}/repos?per_page=100&sort=pushed`, { headers, signal: AbortSignal.timeout(8000) });
    if (!res.ok) throw new Error(`repos ${res.status}`);
    const raw = (await res.json()) as any[];
    const live = raw.filter((r) => FEATURED.has(r.name)).map((r) => ({ name: r.name, pushedAt: r.pushed_at, language: r.language, stars: r.stargazers_count }));
    // Keep private featured repos (not returned publicly) from the snapshot.
    const missing = (snapshot.repos as Repo[]).filter((s) => !live.some((l) => l.name === s.name));
    const repos = [...live, ...missing].sort((a, b) => b.pushedAt.localeCompare(a.pushedAt));
    return { fetchedAt: new Date().toISOString().slice(0, 10), source: 'live', repos, contributions: token ? await contributions(headers) : null };
  } catch (e) {
    console.warn('[github] using snapshot:', (e as Error).message);
    return snapshot as GitHubData;
  }
}

async function contributions(headers: Record<string, string>) {
  try {
    const query = `query { user(login: "${USER}") { contributionsCollection { contributionCalendar { totalContributions weeks { contributionDays { date contributionCount } } } } } }`;
    const res = await fetch('https://api.github.com/graphql', { method: 'POST', headers, body: JSON.stringify({ query }), signal: AbortSignal.timeout(8000) });
    if (!res.ok) return null;
    const cal = (await res.json()).data?.user?.contributionsCollection?.contributionCalendar;
    if (!cal) return null;
    return { total: cal.totalContributions as number, weeks: cal.weeks.map((w: any) => w.contributionDays.map((d: any) => ({ date: d.date, count: d.contributionCount }))) };
  } catch {
    return null;
  }
}
