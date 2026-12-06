import { useState } from 'react';
import { Check, Command, Copy, Github, Linkedin, Mail, Moon, Sun } from 'lucide-react';
import { PERSONAL_IDENTITY } from '../../data/portfolioData';
import type { ThemeMode } from '../../types/portfolio';

interface FooterProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenCommandPalette: () => void;
  onOpenResume: () => void;
}

export function Footer({
  theme,
  onToggleTheme,
  onOpenCommandPalette,
  onOpenResume,
}: FooterProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_IDENTITY.publicEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard restrictions
    }
  };

  return (
    <footer className="border-t border-slate-200 dark:border-white/10 bg-white dark:bg-[#06070A] py-12 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <p className="font-display text-base font-semibold text-slate-900 dark:text-white">
            {PERSONAL_IDENTITY.name}
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {PERSONAL_IDENTITY.tagline}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-500">
            {PERSONAL_IDENTITY.education.institution} · {PERSONAL_IDENTITY.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={PERSONAL_IDENTITY.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-white/10 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-blue-500/40 transition-colors"
          >
            <Github className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>
          <a
            href={PERSONAL_IDENTITY.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-white/10 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-blue-500/40 transition-colors"
          >
            <Linkedin className="h-3.5 w-3.5" />
            <span>LinkedIn</span>
          </a>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-white/10 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-blue-500/40 transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-500" />
                <span>Email Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy Email</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-white/10 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-blue-500/40 transition-colors cursor-pointer"
          >
            <Mail className="h-3.5 w-3.5 hidden" />
            <span>Resume</span>
          </button>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle color theme"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-white/10 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-blue-500/40 transition-colors cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>
          <button
            type="button"
            onClick={onOpenCommandPalette}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-white/10 px-3 py-2 text-xs font-mono text-slate-600 dark:text-slate-300 hover:border-blue-500/40 transition-colors cursor-pointer"
          >
            <Command className="h-3 w-3" />
            <span>K</span>
          </button>
        </div>
      </div>

      <div className="mx-auto max-w-6xl mt-8 pt-6 border-t border-slate-200/70 dark:border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-500">
        <span>© {new Date().getFullYear()} {PERSONAL_IDENTITY.name}. All public project data verified from GitHub.</span>
        <a
          href={`mailto:${PERSONAL_IDENTITY.publicEmail}`}
          className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors font-mono"
        >
          {PERSONAL_IDENTITY.publicEmail}
        </a>
      </div>
    </footer>
  );
}
