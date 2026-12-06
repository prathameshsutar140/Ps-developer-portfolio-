import { useEffect, useState } from 'react';
import {
  BookOpenCheck,
  Briefcase,
  Check,
  Code2,
  Copy,
  Download,
  ExternalLink,
  FileCode2,
  FileText,
  FolderGit2,
  RefreshCw,
} from 'lucide-react';
import {
  KNOWLEDGE_DOMAINS,
  PERSONAL_IDENTITY,
  RECRUITER_BRIEF,
} from '../../data/portfolioData';
import type { GitHubOverviewResponse } from '../../types/portfolio';

interface RecruiterAndReadmeSectionProps {
  githubData: GitHubOverviewResponse | null;
  onRequestInterview: () => void;
  onOpenResume: () => void;
}

function parseReadableReadmeLines(raw: string): Array<{ kind: 'heading' | 'text' | 'bullet'; content: string }> {
  const cleaned = raw
    .replace(/<img[^>]*>/gi, '')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/?(div|table|tr|td|p|center|strong|em|a)[^>]*>/gi, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1');

  const lines: Array<{ kind: 'heading' | 'text' | 'bullet'; content: string }> = [];
  for (const rawLine of cleaned.split('\n')) {
    const trimmed = rawLine.trim();
    if (!trimmed || trimmed === '---' || /^\|[-\s|]+\|$/.test(trimmed)) continue;
    if (trimmed.startsWith('#')) {
      lines.push({ kind: 'heading', content: trimmed.replace(/^#+\s*/, '').replace(/◈|✦/g, '').trim() });
    } else if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
      lines.push({ kind: 'bullet', content: trimmed.slice(2).trim() });
    } else if (trimmed.startsWith('|')) {
      const cells = trimmed
        .split('|')
        .map((c) => c.trim())
        .filter(Boolean);
      if (cells.length > 0) {
        lines.push({ kind: 'bullet', content: cells.join(' — ') });
      }
    } else {
      lines.push({ kind: 'text', content: trimmed });
    }
  }
  return lines;
}

export function RecruiterAndReadmeSection({
  githubData,
  onRequestInterview,
  onOpenResume,
}: RecruiterAndReadmeSectionProps) {
  const [activeTab, setActiveTab] = useState<'knowledge' | 'readme'>('knowledge');
  const [readmeMode, setReadmeMode] = useState<'readable' | 'raw'>('readable');
  const [readmeMarkdown, setReadmeMarkdown] = useState<string | null>(null);
  const [readmeLoading, setReadmeLoading] = useState(false);
  const [readmeError, setReadmeError] = useState<string | null>(null);
  const [copiedReadme, setCopiedReadme] = useState(false);

  const loadProfileReadme = async (refresh = false) => {
    setReadmeLoading(true);
    setReadmeError(null);
    try {
      const res = await fetch(
        refresh ? '/api/github/profile-readme?refresh=1' : '/api/github/profile-readme',
      );
      const ct = res.headers.get('content-type') || '';
      if (res.ok && ct.includes('application/json')) {
        const json = (await res.json()) as { markdown?: string };
        if (json.markdown) {
          setReadmeMarkdown(json.markdown);
          setReadmeLoading(false);
          return;
        }
      }
      const direct = await fetch(
        `https://raw.githubusercontent.com/${PERSONAL_IDENTITY.githubUsername}/${PERSONAL_IDENTITY.githubUsername}/HEAD/README.md`,
      );
      if (!direct.ok) throw new Error('Unable to load GitHub profile README.md.');
      setReadmeMarkdown(await direct.text());
    } catch (err) {
      setReadmeError(
        err instanceof Error ? err.message : 'Could not fetch profile README.md.',
      );
    } finally {
      setReadmeLoading(false);
    }
  };

  useEffect(() => {
    void loadProfileReadme(false);
  }, []);

  const handleCopyReadme = async () => {
    if (!readmeMarkdown) return;
    try {
      await navigator.clipboard.writeText(readmeMarkdown);
      setCopiedReadme(true);
      window.setTimeout(() => setCopiedReadme(false), 1800);
    } catch {
      // ignore
    }
  };

  const handleDownloadReadme = () => {
    if (!readmeMarkdown) return;
    const blob = new Blob([readmeMarkdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'README.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const readableLines = readmeMarkdown ? parseReadableReadmeLines(readmeMarkdown) : [];
  const repoCount = githubData?.profile?.public_repos ?? 53;

  return (
    <section
      id="dossier"
      className="border-b border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#06070A] py-20 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-6xl space-y-12">
        {/* Recruiter Fast-Track Summary */}
        <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0C0E15] p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 pb-8 border-b border-slate-200 dark:border-white/10">
            <div className="space-y-3 max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-mono text-blue-600 dark:text-blue-400">
                <Briefcase className="h-3.5 w-3.5" />
                <span>Recruiter &amp; Hiring Manager Brief</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                Ready to contribute from day one—backed by {repoCount}+ public repositories.
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {RECRUITER_BRIEF.availability} · {RECRUITER_BRIEF.locationPreference}
              </p>
              <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                Target Roles: {RECRUITER_BRIEF.targetRoles.join(' · ')}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onRequestInterview}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-500 transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Request Interview</span>
              </button>
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-white/15 bg-slate-50 dark:bg-[#111521] px-4 py-2.5 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:border-blue-500/50 transition-colors cursor-pointer whitespace-nowrap"
              >
                <FileText className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                <span>View Resume</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-8">
            {RECRUITER_BRIEF.strengths.map((item, index) => (
              <div key={item.title} className="space-y-2">
                <p className="font-mono text-xs text-blue-600 dark:text-blue-400 tabular-nums">
                  0{index + 1}
                </p>
                <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Knowledge Base & Live Profile README.md Switcher */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-mono text-blue-600 dark:text-blue-400 mb-1.5">
                Technical Dossier &amp; Documentation
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                Knowledge Base &amp; Live GitHub README.md
              </h3>
            </div>

            <div className="inline-flex items-center gap-1 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0D1018] p-1 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setActiveTab('knowledge')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'knowledge'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <BookOpenCheck className="h-3.5 w-3.5" />
                <span>Knowledge &amp; CS Proof</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('readme')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'readme'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <FileCode2 className="h-3.5 w-3.5" />
                <span>Profile README.md</span>
              </button>
            </div>
          </div>

          {activeTab === 'knowledge' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {KNOWLEDGE_DOMAINS.map((domain) => (
                <article
                  key={domain.id}
                  className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0C0E15] p-6 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3">
                    <p className="text-xs font-mono text-violet-600 dark:text-violet-400">
                      {domain.curriculumTag}
                    </p>
                    <h4 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                      {domain.title}
                    </h4>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {domain.summary}
                    </p>
                    <ul className="space-y-1.5 pt-1">
                      {domain.topics.map((topic) => (
                        <li
                          key={topic}
                          className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300"
                        >
                          <span className="text-blue-600 dark:text-blue-400 font-mono">·</span>
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-slate-100 dark:border-white/10 space-y-2">
                    <p className="text-[11px] font-mono text-slate-500">
                      Verified Development Repositories
                    </p>
                    <div className="flex flex-wrap gap-x-3 gap-y-1.5">
                      {domain.proofRepos.map((repo) => (
                        <a
                          key={repo.label}
                          href={repo.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-mono text-blue-600 dark:text-blue-400 hover:underline"
                        >
                          <FolderGit2 className="h-3 w-3 shrink-0" />
                          <span>{repo.label}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0C0E15] overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-white/10 px-5 py-3.5 bg-slate-50 dark:bg-[#090B11]">
                <div className="flex items-center gap-2 text-xs font-mono text-slate-700 dark:text-slate-200">
                  <Code2 className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  <span>prathameshsutar140 / README.md</span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0D1018] p-0.5">
                    <button
                      type="button"
                      onClick={() => setReadmeMode('readable')}
                      className={`px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer ${
                        readmeMode === 'readable'
                          ? 'bg-blue-600 text-white'
                          : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      Readable
                    </button>
                    <button
                      type="button"
                      onClick={() => setReadmeMode('raw')}
                      className={`px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer ${
                        readmeMode === 'raw'
                          ? 'bg-blue-600 text-white'
                          : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      Raw Markdown
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyReadme}
                    disabled={!readmeMarkdown}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-white/15 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-blue-500/40 cursor-pointer disabled:opacity-50"
                  >
                    {copiedReadme ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-500" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleDownloadReadme}
                    disabled={!readmeMarkdown}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-white/15 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-blue-500/40 cursor-pointer disabled:opacity-50"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download README.md</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => void loadProfileReadme(true)}
                    disabled={readmeLoading}
                    aria-label="Refresh profile README"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-white/15 px-2.5 py-1.5 text-xs text-slate-600 dark:text-slate-300 hover:border-blue-500/40 cursor-pointer"
                  >
                    <RefreshCw className={`h-3.5 w-3.5 ${readmeLoading ? 'animate-spin' : ''}`} />
                  </button>

                  <a
                    href={`${PERSONAL_IDENTITY.githubUrl}/${PERSONAL_IDENTITY.githubUsername}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline px-1.5"
                  >
                    <span>GitHub</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>

              <div className="p-6 sm:p-8 max-h-[520px] overflow-y-auto">
                {readmeLoading && !readmeMarkdown && (
                  <p className="text-sm text-slate-500 font-mono">
                    Fetching live README.md from github.com/prathameshsutar140...
                  </p>
                )}

                {readmeError && !readmeMarkdown && (
                  <div className="text-sm text-rose-600 dark:text-rose-400 space-y-2">
                    <p>{readmeError}</p>
                    <button
                      type="button"
                      onClick={() => void loadProfileReadme(true)}
                      className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
                    >
                      Retry Fetch
                    </button>
                  </div>
                )}

                {readmeMarkdown && readmeMode === 'raw' && (
                  <pre className="whitespace-pre-wrap break-words font-mono text-xs leading-relaxed text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-[#080A10] p-4 rounded-xl border border-slate-200 dark:border-white/10">
                    {readmeMarkdown}
                  </pre>
                )}

                {readmeMarkdown && readmeMode === 'readable' && (
                  <div className="space-y-3 max-w-3xl">
                    {readableLines.map((line, i) => {
                      if (line.kind === 'heading') {
                        return (
                          <h4
                            key={i}
                            className="font-display text-base sm:text-lg font-semibold text-slate-900 dark:text-white pt-3 first:pt-0 border-t first:border-t-0 border-slate-100 dark:border-white/10"
                          >
                            {line.content}
                          </h4>
                        );
                      }
                      if (line.kind === 'bullet') {
                        return (
                          <p
                            key={i}
                            className="text-sm text-slate-600 dark:text-slate-300 pl-4 relative"
                          >
                            <span className="absolute left-0 text-blue-600 dark:text-blue-400 font-mono">
                              •
                            </span>
                            {line.content}
                          </p>
                        );
                      }
                      return (
                        <p
                          key={i}
                          className="text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                        >
                          {line.content}
                        </p>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
