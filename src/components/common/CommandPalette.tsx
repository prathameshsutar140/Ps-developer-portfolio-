import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  FileText,
  FolderGit2,
  Github,
  Linkedin,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { PERSONAL_IDENTITY, PROJECTS } from '../../data/portfolioData';
import type { ProjectItem, ThemeMode } from '../../types/portfolio';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onOpenResume: () => void;
  onJumpToSection: (selector: string) => void;
}

export function CommandPalette({
  open,
  onClose,
  theme,
  onToggleTheme,
  onSelectProject,
  onOpenResume,
  onJumpToSection,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const sections = useMemo(
    () => [
      { label: 'Go to Recruiter Brief & Profile README.md', target: '#dossier' },
      { label: 'Go to About & Journey', target: '#about' },
      { label: 'Go to Technical Skills', target: '#skills' },
      { label: 'Go to Featured Projects', target: '#projects' },
      { label: 'Go to Live GitHub Explorer', target: '#github' },
      { label: 'Go to Achievements & LinkedIn', target: '#experience' },
      { label: 'Go to Contact Form', target: '#contact' },
    ],
    [],
  );

  const filteredSections = sections.filter((s) =>
    s.label.toLowerCase().includes(query.trim().toLowerCase()),
  );

  const filteredProjects = PROJECTS.filter(
    (p) =>
      p.name.toLowerCase().includes(query.trim().toLowerCase()) ||
      p.technologies.some((t) => t.toLowerCase().includes(query.trim().toLowerCase())),
  ).slice(0, 6);

  if (!open) return null;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_IDENTITY.publicEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      className="fixed inset-0 z-[80] flex items-start justify-center bg-black/60 backdrop-blur-sm px-4 pt-20 sm:pt-28"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#0D1018] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-200 dark:border-white/10 px-4 py-3.5">
          <Search className="h-4 w-4 text-slate-400 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search sections, projects, or actions..."
            className="w-full bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="rounded-md p-1 text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[62vh] overflow-y-auto p-3 space-y-4">
          {/* Quick Actions */}
          <div>
            <p className="px-2 pb-1.5 text-xs font-medium text-slate-500">Quick Actions</p>
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => {
                  onToggleTheme();
                  onClose();
                }}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5 cursor-pointer"
              >
                <span className="flex items-center gap-2.5">
                  {theme === 'dark' ? (
                    <Sun className="h-4 w-4 text-blue-500" />
                  ) : (
                    <Moon className="h-4 w-4 text-violet-500" />
                  )}
                  <span>Switch to {theme === 'dark' ? 'Light' : 'Dark'} Theme</span>
                </span>
              </button>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5 cursor-pointer"
              >
                <span className="flex items-center gap-2.5">
                  {copied ? (
                    <Check className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <Copy className="h-4 w-4 text-blue-500" />
                  )}
                  <span>
                    {copied ? 'Copied!' : `Copy Email (${PERSONAL_IDENTITY.publicEmail})`}
                  </span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenResume();
                }}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5 cursor-pointer"
              >
                <span className="flex items-center gap-2.5">
                  <FileText className="h-4 w-4 text-blue-500" />
                  <span>Open Resume &amp; Download</span>
                </span>
              </button>

              <a
                href={PERSONAL_IDENTITY.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5"
              >
                <span className="flex items-center gap-2.5">
                  <Github className="h-4 w-4" />
                  <span>Open GitHub Profile</span>
                </span>
                <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
              </a>

              <a
                href={PERSONAL_IDENTITY.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5"
              >
                <span className="flex items-center gap-2.5">
                  <Linkedin className="h-4 w-4 text-blue-500" />
                  <span>Open LinkedIn Profile</span>
                </span>
                <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          {filteredSections.length > 0 && (
            <div>
              <p className="px-2 pb-1.5 text-xs font-medium text-slate-500">Navigation</p>
              <div className="space-y-1">
                {filteredSections.map((s) => (
                  <button
                    key={s.target}
                    type="button"
                    onClick={() => {
                      onClose();
                      onJumpToSection(s.target);
                    }}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5 cursor-pointer"
                  >
                    <span>{s.label}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Projects */}
          {filteredProjects.length > 0 && (
            <div>
              <p className="px-2 pb-1.5 text-xs font-medium text-slate-500">Projects</p>
              <div className="space-y-1">
                {filteredProjects.map((project) => (
                  <button
                    key={project.slug}
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectProject(project);
                    }}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5 cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <FolderGit2 className="h-4 w-4 text-violet-500 shrink-0" />
                      <span className="truncate font-medium">{project.name}</span>
                    </span>
                    <span className="text-xs text-slate-400 ml-3 shrink-0">
                      {project.technologies.slice(0, 2).join(' · ')}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
