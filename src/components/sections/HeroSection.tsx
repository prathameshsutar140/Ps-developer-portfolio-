import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowDown,
  ArrowRight,
  Command,
  Download,
  Github,
  Linkedin,
  Moon,
  Sun,
  Terminal,
} from 'lucide-react';
import { PERSONAL_IDENTITY } from '../../data/portfolioData';
import type { GitHubOverviewResponse, ThemeMode } from '../../types/portfolio';
import { SelfBuildingStage } from '../interactive/SelfBuildingStage';
import { MagneticButton } from '../common/MagneticButton';

interface HeroSectionProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenCommandPalette: () => void;
  onOpenResume: () => void;
  onRequestInterview: () => void;
  githubData: GitHubOverviewResponse | null;
}

export function HeroSection({
  theme,
  onToggleTheme,
  onOpenCommandPalette,
  onOpenResume,
  onRequestInterview,
  githubData,
}: HeroSectionProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [avatarFailed, setAvatarFailed] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PERSONAL_IDENTITY.animatedRoles.length);
    }, 2600);
    return () => window.clearInterval(interval);
  }, []);

  const currentRole = PERSONAL_IDENTITY.animatedRoles[roleIndex];
  const publicReposCount = githubData?.profile?.public_repos;

  const scrollToProjects = () => {
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#06070A] bg-editorial-grid"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-10 pb-14 lg:pt-16 lg:pb-20">
        {/* Top Utility Strip (Theme, Command Palette, Availability Text — zero pulsing dots) */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/80 dark:border-white/10 pb-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="h-9 w-9 rounded-full overflow-hidden border border-slate-300 dark:border-white/20 bg-slate-200 dark:bg-slate-800 shrink-0 flex items-center justify-center">
              {!avatarFailed ? (
                <img
                  src={githubData?.profile?.avatar_url || PERSONAL_IDENTITY.avatarUrl}
                  alt="Prathamesh Sutar profile portrait"
                  referrerPolicy="no-referrer"
                  onError={() => setAvatarFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <span className="font-mono text-xs font-semibold text-slate-700 dark:text-slate-200">
                  PS
                </span>
              )}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-slate-900 dark:text-slate-100 truncate">
                {PERSONAL_IDENTITY.name}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                {PERSONAL_IDENTITY.availabilityText}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenCommandPalette}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-white/15 bg-white dark:bg-[#0D1017] px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-blue-500/50 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Command className="h-3.5 w-3.5 text-blue-500" />
              <span>Command</span>
              <span className="font-mono text-[11px] text-slate-400">K</span>
            </button>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-white/15 bg-white dark:bg-[#0D1017] px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-blue-500/50 transition-colors cursor-pointer whitespace-nowrap"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-blue-400" />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-violet-600" />
                  <span>Dark</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Main Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between py-2"
          >
            <div className="space-y-6">
              <div className="text-xs font-medium text-slate-600 dark:text-slate-400 flex flex-wrap items-center gap-2">
                <span>Computer Engineering Student</span>
                <span aria-hidden="true">·</span>
                <span>S.E.S. Polytechnic, Solapur</span>
                <span aria-hidden="true">·</span>
                <span className="text-blue-600 dark:text-blue-400 font-mono">
                  {currentRole}
                </span>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-mono tracking-wide text-blue-600 dark:text-blue-400">
                  Prathamesh Sutar
                </p>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.06] text-slate-900 dark:text-white">
                  {PERSONAL_IDENTITY.heroTitleLine1}
                  <br />
                  <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-violet-600 dark:from-blue-400 dark:via-blue-300 dark:to-violet-400 bg-clip-text text-transparent">
                    {PERSONAL_IDENTITY.heroTitleLine2}
                  </span>
                </h1>
              </div>

              <p className="max-w-xl text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
                {PERSONAL_IDENTITY.heroSubheading}
              </p>

              {/* Primary + Secondary CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <MagneticButton
                  onClick={scrollToProjects}
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-500 transition-colors cursor-pointer whitespace-nowrap shadow-sm"
                >
                  <span>Explore My Work</span>
                  <ArrowRight className="h-4 w-4" />
                </MagneticButton>

                <button
                  type="button"
                  onClick={onRequestInterview}
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-600/40 bg-blue-600/10 px-4 py-3 text-sm font-semibold text-blue-700 dark:border-blue-400/40 dark:bg-blue-500/15 dark:text-blue-300 hover:bg-blue-600/20 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Hire / Interview</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-[#0D1017] px-4 py-3 text-sm font-medium text-slate-800 dark:text-slate-100 hover:border-blue-500/50 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Download className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  <span>Download Resume</span>
                </button>

                <a
                  href={PERSONAL_IDENTITY.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Prathamesh Sutar on GitHub"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-[#0D1017] px-4 py-3 text-sm font-medium text-slate-800 dark:text-slate-100 hover:border-blue-500/50 transition-colors whitespace-nowrap"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </a>

                <a
                  href={PERSONAL_IDENTITY.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Prathamesh Sutar on LinkedIn"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-[#0D1017] px-4 py-3 text-sm font-medium text-slate-800 dark:text-slate-100 hover:border-blue-500/50 transition-colors whitespace-nowrap"
                >
                  <Linkedin className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            {/* Terminal-Inspired Introduction Strip */}
            <div className="mt-8 rounded-xl border border-slate-200 dark:border-white/10 bg-white/90 dark:bg-[#0B0D14]/90 p-4 font-mono text-xs text-slate-600 dark:text-slate-300">
              <div className="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-slate-200/80 dark:border-white/10">
                <span className="inline-flex items-center gap-2 text-slate-800 dark:text-slate-200 font-medium">
                  <Terminal className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                  <span>prathamesh@solapur:~/portfolio</span>
                </span>
                <span className="text-slate-400">
                  {PERSONAL_IDENTITY.education.curriculum}
                </span>
              </div>
              <p className="leading-relaxed">
                <span className="text-blue-600 dark:text-blue-400">focus:</span>{' '}
                C / C++ foundations · React &amp; TypeScript · Interactive UI · Gemini AI workflows
              </p>
              <p className="mt-1 leading-relaxed">
                <span className="text-violet-600 dark:text-violet-400">tagline:</span>{' '}
                &ldquo;{PERSONAL_IDENTITY.tagline}&rdquo;
              </p>
            </div>
          </motion.div>

          {/* Right Column: Interactive Self-Building & Builder Crew Stage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex"
          >
            <SelfBuildingStage theme={theme} publicReposCount={publicReposCount} />
          </motion.div>
        </div>

        {/* Full-Width Verified Identity Row Below Hero Split */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 border-t border-slate-200 dark:border-white/10 pt-6">
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Target Roles</p>
            <p className="mt-1 text-sm font-medium text-slate-900 dark:text-white">
              SWE Intern · Frontend / Full-Stack
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Live Deployed Apps</p>
            <p className="mt-1 text-sm font-mono font-semibold tabular-nums text-slate-900 dark:text-white">
              6 verified live web builds
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Public GitHub Repositories</p>
            <p className="mt-1 text-sm font-mono font-semibold tabular-nums text-slate-900 dark:text-white">
              {typeof publicReposCount === 'number' ? `${publicReposCount} verified repos` : 'Loading GitHub...'}
            </p>
          </div>
          <div className="flex items-center justify-between sm:justify-end">
            <a
              href="#dossier"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#dossier')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              <span>Recruiter brief &amp; README</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
