import { useMemo, useState } from 'react';
import {
  AlertCircle,
  ExternalLink,
  GitFork,
  Github,
  MapPin,
  RefreshCw,
  Search,
  Star,
  Users,
} from 'lucide-react';
import { PERSONAL_IDENTITY } from '../../data/portfolioData';
import type { ActivityDay, GitHubOverviewResponse } from '../../types/portfolio';

interface GitHubSectionProps {
  data: GitHubOverviewResponse | null;
  loading: boolean;
  error: string | null;
  onRefresh: () => void;
}

const HEATMAP_LEVEL_CLASSES: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: 'bg-slate-200/80 dark:bg-white/5',
  1: 'bg-blue-200 dark:bg-blue-950',
  2: 'bg-blue-400 dark:bg-blue-800',
  3: 'bg-blue-500 dark:bg-blue-600',
  4: 'bg-blue-600 dark:bg-blue-400',
};

function groupWeeks(days: ActivityDay[]): ActivityDay[][] {
  const weeks: ActivityDay[][] = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }
  return weeks;
}

function formatDateShort(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  } catch {
    return iso;
  }
}

export function GitHubSection({ data, loading, error, onRefresh }: GitHubSectionProps) {
  const [search, setSearch] = useState('');
  const [languageFilter, setLanguageFilter] = useState('All');
  const [sortBy, setSortBy] = useState<'updated' | 'stars'>('updated');
  const [hoveredDay, setHoveredDay] = useState<ActivityDay | null>(null);
  const [showAllRepos, setShowAllRepos] = useState(false);

  const languages = useMemo(() => {
    if (!data?.repos) return ['All'];
    const set = new Set<string>();
    data.repos.forEach((r) => {
      if (r.language) set.add(r.language);
    });
    return ['All', ...Array.from(set).sort()];
  }, [data?.repos]);

  const filteredRepos = useMemo(() => {
    if (!data?.repos) return [];
    const q = search.trim().toLowerCase();
    return data.repos
      .filter((r) => {
        const langOk = languageFilter === 'All' || r.language === languageFilter;
        if (!langOk) return false;
        if (!q) return true;
        return (
          r.name.toLowerCase().includes(q) ||
          (r.description ?? '').toLowerCase().includes(q) ||
          (r.language ?? '').toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        if (sortBy === 'stars') {
          return b.stargazers_count - a.stargazers_count;
        }
        return new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime();
      });
  }, [data?.repos, languageFilter, search, sortBy]);

  const visibleRepos = showAllRepos ? filteredRepos : filteredRepos.slice(0, 9);
  const weeks = useMemo(
    () => (data?.activity?.days ? groupWeeks(data.activity.days) : []),
    [data?.activity?.days],
  );

  return (
    <section
      id="github"
      className="border-b border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#06070A] py-20 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-6xl space-y-10">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-blue-600 dark:text-blue-400 mb-2">
              04. Live GitHub Integration
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              Real-time repositories &amp; public activity.
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400">
              Fetched directly from the GitHub REST API for{' '}
              <span className="font-mono text-slate-800 dark:text-slate-200">
                @{PERSONAL_IDENTITY.githubUsername}
              </span>
              . No mocked metrics.
            </p>
          </div>

          <button
            type="button"
            onClick={onRefresh}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-[#0D1018] px-4 py-2.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-blue-500/50 transition-colors cursor-pointer disabled:opacity-50 self-start sm:self-auto"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>{loading ? 'Syncing GitHub...' : 'Refresh Live Data'}</span>
          </button>
        </div>

        {/* Error State */}
        {error && !data && (
          <div className="rounded-2xl border border-rose-300 dark:border-rose-500/30 bg-rose-50 dark:bg-rose-950/20 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-semibold text-rose-900 dark:text-rose-200">
                  GitHub API Unavailable
                </h3>
                <p className="text-xs text-rose-700 dark:text-rose-300 mt-1">{error}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onRefresh}
                className="rounded-lg bg-rose-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-rose-500 cursor-pointer"
              >
                Retry
              </button>
              <a
                href={PERSONAL_IDENTITY.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium text-rose-800 dark:text-rose-200 underline"
              >
                Open GitHub Profile ↗
              </a>
            </div>
          </div>
        )}

        {/* Loading Skeleton */}
        {loading && !data && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-pulse">
            <div className="lg:col-span-4 h-60 rounded-2xl bg-slate-200 dark:bg-white/5" />
            <div className="lg:col-span-8 h-60 rounded-2xl bg-slate-200 dark:bg-white/5" />
          </div>
        )}

        {/* Loaded Profile + Heatmap */}
        {data && (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* GitHub Profile Card */}
              <div className="lg:col-span-4 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0C0E15] p-6 flex flex-col justify-between gap-5">
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <img
                      src={data.profile.avatar_url}
                      alt={`${data.profile.login} GitHub avatar`}
                      referrerPolicy="no-referrer"
                      className="h-14 w-14 rounded-xl border border-slate-200 dark:border-white/15 object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white truncate">
                        {data.profile.name || PERSONAL_IDENTITY.name}
                      </h3>
                      <p className="text-xs font-mono text-blue-600 dark:text-blue-400 truncate">
                        @{data.profile.login}
                      </p>
                    </div>
                  </div>

                  {data.profile.bio && (
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {data.profile.bio}
                    </p>
                  )}

                  <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 dark:border-white/10">
                    <div>
                      <p className="text-[11px] text-slate-500">Public Repos</p>
                      <p className="font-mono text-lg font-bold tabular-nums text-slate-900 dark:text-white">
                        {data.profile.public_repos}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] text-slate-500">Followers</p>
                      <p className="font-mono text-lg font-bold tabular-nums text-slate-900 dark:text-white">
                        {data.profile.followers}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] text-slate-500">Following</p>
                      <p className="font-mono text-lg font-bold tabular-nums text-slate-900 dark:text-white">
                        {data.profile.following}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-white/10 flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 truncate">
                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{data.profile.location || PERSONAL_IDENTITY.location}</span>
                  </span>
                  <a
                    href={data.profile.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 dark:bg-white px-3.5 py-2 text-xs font-semibold text-white dark:text-slate-900 hover:opacity-90 transition-opacity shrink-0"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>Profile</span>
                  </a>
                </div>
              </div>

              {/* Interactive Contribution & Public Activity Heatmap */}
              <div className="lg:col-span-8 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0C0E15] p-6 flex flex-col justify-between gap-5">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                      {data.activity.source === 'github_graphql'
                        ? 'GitHub Contribution Calendar (26 Weeks)'
                        : 'Public Push & Repository Activity (26 Weeks)'}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {data.activity.source === 'github_graphql'
                        ? `${data.graphqlTotalContributions} contributions recorded via authenticated GitHub GraphQL`
                        : `${data.activity.totalRecordedSignals} recorded public event & repository push signals (REST API)`}
                    </p>
                  </div>

                  <div className="text-xs font-mono text-slate-600 dark:text-slate-300 tabular-nums min-h-[18px]">
                    {hoveredDay
                      ? `${formatDateShort(hoveredDay.date)} · ${hoveredDay.count} signal${hoveredDay.count === 1 ? '' : 's'}`
                      : 'Hover any cell to inspect'}
                  </div>
                </div>

                {/* 26-Week Heatmap Grid */}
                <div className="overflow-x-auto pb-1">
                  <div className="inline-flex gap-1.5 min-w-full justify-between">
                    {weeks.map((week, wIdx) => (
                      <div key={wIdx} className="flex flex-col gap-1.5">
                        {week.map((day) => (
                          <button
                            key={day.date}
                            type="button"
                            onMouseEnter={() => setHoveredDay(day)}
                            onFocus={() => setHoveredDay(day)}
                            aria-label={`${day.date}: ${day.count} activity signals`}
                            className={`h-3.5 w-3.5 rounded-[3px] transition-transform hover:scale-125 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 cursor-pointer ${
                              HEATMAP_LEVEL_CLASSES[day.level]
                            }`}
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-slate-100 dark:border-white/10 text-xs text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5" />
                    Latest sync: {formatDateShort(data.meta.fetchedAt)}
                    {data.stale ? ' (cached)' : ''}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span>Less</span>
                    {([0, 1, 2, 3, 4] as const).map((lvl) => (
                      <span
                        key={lvl}
                        className={`inline-block h-3 w-3 rounded-[2px] ${HEATMAP_LEVEL_CLASSES[lvl]}`}
                      />
                    ))}
                    <span>More</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Live Repository Explorer Controls */}
            <div className="space-y-5">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  {languages.slice(0, 8).map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => setLanguageFilter(lang)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        languageFilter === lang
                          ? 'border-blue-600 bg-blue-600 text-white'
                          : 'border-slate-200 dark:border-white/10 bg-white dark:bg-[#0D1018] text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-white/25'
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="relative flex-1 sm:w-56">
                    <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                    <input
                      type="text"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search repositories..."
                      aria-label="Search GitHub repositories"
                      className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-white dark:bg-[#0D1018] pl-8 pr-3 py-2 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as 'updated' | 'stars')}
                    aria-label="Sort repositories"
                    className="rounded-lg border border-slate-200 dark:border-white/15 bg-white dark:bg-[#0D1018] px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 focus:border-blue-500 focus:outline-none cursor-pointer"
                  >
                    <option value="updated">Sort: Recently Pushed</option>
                    <option value="stars">Sort: Most Starred</option>
                  </select>
                </div>
              </div>

              {/* Repository Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {visibleRepos.map((repo) => (
                  <article
                    key={repo.id}
                    className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0C0E15] p-5 flex flex-col justify-between gap-4 hover:border-blue-500/40 transition-colors"
                  >
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <a
                          href={repo.html_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-display text-base font-semibold text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors break-words"
                        >
                          {repo.name}
                        </a>
                        {repo.homepage && (
                          <a
                            href={repo.homepage}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Live link for ${repo.name}`}
                            className="text-blue-600 dark:text-blue-400 hover:opacity-80 shrink-0"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>

                      <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300 line-clamp-3">
                        {repo.description || 'Public GitHub repository by Prathamesh Sutar.'}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 dark:border-white/10 flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <div className="flex items-center gap-3 font-mono tabular-nums">
                        <span>{repo.language || 'Code'}</span>
                        <span className="inline-flex items-center gap-1">
                          <Star className="h-3 w-3" />
                          {repo.stargazers_count}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <GitFork className="h-3 w-3" />
                          {repo.forks_count}
                        </span>
                      </div>
                      <span className="tabular-nums">{formatDateShort(repo.pushed_at)}</span>
                    </div>
                  </article>
                ))}
              </div>

              {filteredRepos.length > 9 && (
                <div className="flex justify-center pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAllRepos((prev) => !prev)}
                    className="rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-[#0D1018] px-5 py-2.5 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:border-blue-500/50 transition-colors cursor-pointer"
                  >
                    {showAllRepos
                      ? 'Show Fewer Repositories'
                      : `Show All ${filteredRepos.length} Matching Repositories`}
                  </button>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
