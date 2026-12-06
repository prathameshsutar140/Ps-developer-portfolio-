import { useCallback, useEffect, useState } from 'react';
import type {
  ActivityDay,
  GitHubEvent,
  GitHubOverviewResponse,
  GitHubProfile,
  GitHubRepo,
} from '../types/portfolio';

const GITHUB_USER = 'prathameshsutar140';

function deriveFallbackActivity(
  repos: GitHubRepo[],
  events: GitHubEvent[],
): {
  source: 'public_events_and_repos';
  days: ActivityDay[];
  totalRecordedSignals: number;
} {
  const counts = new Map<string, number>();
  for (const ev of events) {
    if (!ev.created_at) continue;
    const d = ev.created_at.slice(0, 10);
    counts.set(d, (counts.get(d) ?? 0) + 1);
  }
  for (const r of repos) {
    if (r.pushed_at) {
      const p = r.pushed_at.slice(0, 10);
      counts.set(p, (counts.get(p) ?? 0) + 1);
    }
    if (r.created_at) {
      const c = r.created_at.slice(0, 10);
      counts.set(c, (counts.get(c) ?? 0) + 1);
    }
  }

  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  const days: ActivityDay[] = [];
  let total = 0;

  for (let i = 181; i >= 0; i--) {
    const dt = new Date(today.getTime() - i * 86400000);
    const iso = dt.toISOString().slice(0, 10);
    const count = counts.get(iso) ?? 0;
    total += count;
    let level: 0 | 1 | 2 | 3 | 4 = 0;
    if (count >= 5) level = 4;
    else if (count >= 3) level = 3;
    else if (count === 2) level = 2;
    else if (count === 1) level = 1;
    days.push({ date: iso, count, level });
  }

  return { source: 'public_events_and_repos', days, totalRecordedSignals: total };
}

async function fetchDirectPublicGitHub(): Promise<GitHubOverviewResponse> {
  const [userRes, reposRes, eventsRes] = await Promise.all([
    fetch(`https://api.github.com/users/${GITHUB_USER}`),
    fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated`),
    fetch(`https://api.github.com/users/${GITHUB_USER}/events/public?per_page=100`),
  ]);

  if (userRes.status === 403 || userRes.status === 429) {
    throw new Error('GitHub public API rate limit reached. Please retry in a few minutes.');
  }
  if (!userRes.ok || !reposRes.ok) {
    throw new Error('Failed to load public GitHub profile data.');
  }

  const profile = (await userRes.json()) as GitHubProfile;
  const repos = (await reposRes.json()) as GitHubRepo[];
  const eventsRaw = eventsRes.ok ? ((await eventsRes.json()) as Array<Record<string, unknown>>) : [];
  const events: GitHubEvent[] = eventsRaw.slice(0, 30).map((e) => ({
    id: String(e.id ?? ''),
    type: String(e.type ?? 'Event'),
    repo: String((e.repo as { name?: string } | undefined)?.name ?? ''),
    created_at: String(e.created_at ?? ''),
  }));

  return {
    profile,
    repos,
    events,
    activity: deriveFallbackActivity(repos, events),
    graphqlTotalContributions: null,
    meta: {
      fetchedAt: new Date().toISOString(),
      rateLimitRemaining: userRes.headers.get('x-ratelimit-remaining'),
      rateLimitReset: userRes.headers.get('x-ratelimit-reset'),
    },
  };
}

export function useGitHubData() {
  const [data, setData] = useState<GitHubOverviewResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async (forceRefresh = false) => {
    setLoading(true);
    setError(null);
    try {
      const endpoint = forceRefresh ? '/api/github/overview?refresh=1' : '/api/github/overview';
      const res = await fetch(endpoint);
      const contentType = res.headers.get('content-type') || '';

      if (res.ok && contentType.includes('application/json')) {
        const json = (await res.json()) as GitHubOverviewResponse;
        setData(json);
        setLoading(false);
        return;
      }

      if (res.status === 429) {
        const errBody = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(errBody.error || 'GitHub API rate limit reached. Please retry shortly.');
      }

      // Fallback for static-only hosting
      const direct = await fetchDirectPublicGitHub();
      setData(direct);
    } catch (err) {
      try {
        const direct = await fetchDirectPublicGitHub();
        setData(direct);
      } catch (fallbackErr) {
        const msg =
          fallbackErr instanceof Error
            ? fallbackErr.message
            : err instanceof Error
              ? err.message
              : 'Unable to fetch GitHub data.';
        setError(msg);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load(false);
  }, [load]);

  return { data, loading, error, refresh: () => void load(true) };
}
