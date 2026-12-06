import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  FileCode2,
  Folder,
  FolderGit2,
  FileText,
  X,
} from 'lucide-react';
import { PERSONAL_IDENTITY } from '../../data/portfolioData';
import type { ProjectItem, RepoDetailsResponse } from '../../types/portfolio';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

function formatBytes(bytes: number): string {
  if (!bytes) return '—';
  if (bytes < 1024) return `${bytes} B`;
  return `${(bytes / 1024).toFixed(1)} KB`;
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  const [imgError, setImgError] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'files'>('overview');
  const [repoDetails, setRepoDetails] = useState<RepoDetailsResponse | null>(null);
  const [detailsLoading, setDetailsLoading] = useState(false);

  useEffect(() => {
    setImgError(false);
    setActiveTab('overview');
    setRepoDetails(null);
  }, [project?.slug]);

  useEffect(() => {
    if (!project) return;
    const prevTitle = document.title;
    document.title = `${project.name} — Prathamesh Sutar`;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.title = prevTitle;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  useEffect(() => {
    if (!project || activeTab !== 'files' || repoDetails) return;
    let cancelled = false;
    const load = async () => {
      setDetailsLoading(true);
      try {
        const res = await fetch(
          `/api/github/repo-details?repo=${encodeURIComponent(project.repoName)}`,
        );
        const ct = res.headers.get('content-type') || '';
        if (res.ok && ct.includes('application/json')) {
          const data = (await res.json()) as RepoDetailsResponse;
          if (!cancelled) setRepoDetails(data);
          return;
        }
        // Static-host direct GitHub fallback
        const [filesRes, rmRes] = await Promise.all([
          fetch(
            `https://api.github.com/repos/${PERSONAL_IDENTITY.githubUsername}/${project.repoName}/contents`,
          ),
          fetch(
            `https://raw.githubusercontent.com/${PERSONAL_IDENTITY.githubUsername}/${project.repoName}/HEAD/README.md`,
          ),
        ]);
        const rawFiles = filesRes.ok ? ((await filesRes.json()) as Array<Record<string, unknown>>) : [];
        const files = Array.isArray(rawFiles)
          ? rawFiles.map((f) => ({
              name: String(f.name ?? ''),
              path: String(f.path ?? ''),
              type: (f.type === 'dir' ? 'dir' : 'file') as 'file' | 'dir',
              size: Number(f.size ?? 0),
              html_url: String(f.html_url ?? ''),
            }))
          : [];
        const readme = rmRes.ok ? await rmRes.text() : null;
        if (!cancelled) setRepoDetails({ repo: project.repoName, readme, files });
      } catch {
        if (!cancelled) setRepoDetails({ repo: project.repoName, readme: null, files: [] });
      } finally {
        if (!cancelled) setDetailsLoading(false);
      }
    };
    void load();
    return () => {
      cancelled = true;
    };
  }, [activeTab, project, repoDetails]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.name} project details`}
      className="fixed inset-0 z-[75] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 overflow-y-auto"
      onClick={onClose}
    >
      <article
        className="relative my-auto w-full max-w-3xl rounded-2xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#0B0E15] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between gap-4 border-b border-slate-200 dark:border-white/10 px-6 py-4">
          <div className="min-w-0">
            <p className="text-xs font-mono text-blue-600 dark:text-blue-400 truncate">
              {project.accentLabel} · {project.repoName}
            </p>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white truncate">
              {project.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-white/15 text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer shrink-0"
          >
            <X className="h-4 w-4" />
          </button>
        </header>

        {/* Sub-navigation tabs inside project detail */}
        <div className="flex items-center gap-2 border-b border-slate-200 dark:border-white/10 px-6 py-2.5 bg-slate-50 dark:bg-[#080B11]">
          <button
            type="button"
            onClick={() => setActiveTab('overview')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              activeTab === 'overview'
                ? 'bg-blue-600 text-white'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Overview &amp; Stack</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('files')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              activeTab === 'files'
                ? 'bg-blue-600 text-white'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <FileCode2 className="h-3.5 w-3.5" />
            <span>README.md &amp; Development Files</span>
          </button>
        </div>

        <div className="overflow-y-auto p-6 space-y-6">
          {activeTab === 'overview' ? (
            <>
              {project.thumbnail && !imgError && (
                <div className="aspect-[16/9] w-full rounded-xl overflow-hidden border border-slate-200 dark:border-white/10 bg-slate-900">
                  <img
                    src={project.thumbnail}
                    alt={`${project.name} preview`}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover"
                  />
                </div>
              )}

              <div className="space-y-3">
                <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                  {project.tagline}
                </p>
                <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.fullDescription}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                <div className="space-y-3">
                  <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                    Key Features
                  </h3>
                  <ul className="space-y-2">
                    {project.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300"
                      >
                        <CheckCircle2 className="h-4 w-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                      Technology Stack
                    </h3>
                    <p className="text-sm font-mono leading-relaxed text-slate-600 dark:text-slate-300">
                      {project.technologies.join(' · ')}
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#10141F] p-4 space-y-1.5">
                    <p className="text-xs font-medium text-slate-700 dark:text-slate-200">
                      Verification Status
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {project.verifiedNote}
                    </p>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="space-y-6">
              {detailsLoading && (
                <p className="text-xs font-mono text-slate-500">
                  Loading live repository file tree &amp; README.md from GitHub...
                </p>
              )}

              {!detailsLoading && repoDetails && (
                <>
                  {/* Root Development Files */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                        Repository Root Files ({repoDetails.files.length})
                      </h3>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-mono text-blue-600 dark:text-blue-400 hover:underline"
                      >
                        Browse full tree ↗
                      </a>
                    </div>

                    {repoDetails.files.length > 0 ? (
                      <div className="divide-y divide-slate-200 dark:divide-white/10 rounded-xl border border-slate-200 dark:border-white/10 overflow-hidden">
                        {repoDetails.files.map((entry) => (
                          <a
                            key={entry.path}
                            href={entry.html_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between gap-3 px-4 py-2.5 text-xs hover:bg-slate-50 dark:hover:bg-white/5 transition-colors"
                          >
                            <span className="flex items-center gap-2.5 font-mono text-slate-800 dark:text-slate-200 min-w-0">
                              {entry.type === 'dir' ? (
                                <Folder className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
                              ) : (
                                <FileCode2 className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                              )}
                              <span className="truncate">{entry.name}</span>
                            </span>
                            <span className="font-mono text-slate-400 tabular-nums shrink-0">
                              {entry.type === 'dir' ? 'dir' : formatBytes(entry.size)}
                            </span>
                          </a>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-slate-500">
                        File list unavailable right now — open repository directly on GitHub.
                      </p>
                    )}
                  </div>

                  {/* Repository README.md */}
                  <div className="space-y-3">
                    <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                      Repository README.md
                    </h3>
                    {repoDetails.readme ? (
                      <pre className="whitespace-pre-wrap break-words rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#080A10] p-4 font-mono text-xs leading-relaxed text-slate-700 dark:text-slate-300 max-h-80 overflow-y-auto">
                        {repoDetails.readme}
                      </pre>
                    ) : (
                      <p className="text-xs text-slate-500">
                        No README.md file found in this repository root.
                      </p>
                    )}
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        <footer className="border-t border-slate-200 dark:border-white/10 px-6 py-4 flex flex-wrap items-center justify-between gap-3 bg-slate-50 dark:bg-[#080B11]">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-4 py-2 text-xs font-semibold hover:opacity-90 transition-opacity"
            >
              <FolderGit2 className="h-3.5 w-3.5" />
              <span>View Source on GitHub</span>
            </a>

            {project.liveDemoUrl ? (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500 transition-colors"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Open Live Demo</span>
              </a>
            ) : (
              <span className="text-xs text-slate-500 dark:text-slate-400">
                No hosted demo URL published in repository metadata
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer"
          >
            Close (ESC)
          </button>
        </footer>
      </article>
    </div>
  );
}
