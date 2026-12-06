import { Award, BookOpen, CheckCircle2, Clock, ExternalLink, GraduationCap, Linkedin, Trophy } from 'lucide-react';
import { LINKEDIN_CURATED, TIMELINE_ENTRIES } from '../../data/portfolioData';
import type { TimelineEntry } from '../../types/portfolio';

function getEntryIcon(type: TimelineEntry['type']) {
  switch (type) {
    case 'Education':
      return <GraduationCap className="h-4 w-4 text-blue-600 dark:text-blue-400" />;
    case 'Competition':
      return <Trophy className="h-4 w-4 text-violet-600 dark:text-violet-400" />;
    case 'Milestone':
      return <Award className="h-4 w-4 text-blue-600 dark:text-blue-400" />;
    case 'Certification & Workshop':
      return <BookOpen className="h-4 w-4 text-slate-500 dark:text-slate-400" />;
  }
}

export function LinkedInAndAchievementsSection() {
  return (
    <section
      id="experience"
      className="border-b border-slate-200 dark:border-white/10 bg-white dark:bg-[#080A0F] py-20 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-6xl space-y-16">
        {/* Experience & Achievements Timeline */}
        <div>
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-mono text-blue-600 dark:text-blue-400 mb-2">
              05. Experience, Competitions &amp; Milestones
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              Verified academic foundation &amp; competition highlights.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400">
              Only verified education, public project milestones, and explicitly labeled
              participation highlights appear below—zero fabricated awards or employment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {TIMELINE_ENTRIES.map((entry) => (
              <article
                key={entry.id}
                className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-[#0C0E15] p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-200">
                      {getEntryIcon(entry.type)}
                      <span>{entry.type}</span>
                    </span>
                    <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                      {entry.period}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                      {entry.title}
                    </h3>
                    <p className="text-xs font-medium text-blue-600 dark:text-blue-400 mt-1">
                      {entry.organization}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {entry.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-200/70 dark:border-white/10 flex items-center gap-2 text-xs">
                  {entry.verified ? (
                    <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 font-medium">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>Verified record</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-amber-700 dark:text-amber-300">
                      <Clock className="h-3.5 w-3.5 shrink-0" />
                      <span>{entry.verificationNote}</span>
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* LinkedIn Curated Profile Card */}
        <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0C0E15] p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center gap-2.5 text-xs font-mono text-blue-600 dark:text-blue-400">
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn Presence · Curated Profile</span>
              </div>

              <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                Connect with me on LinkedIn
              </h3>

              <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                {LINKEDIN_CURATED.headline}
              </p>

              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {LINKEDIN_CURATED.intro}
              </p>

              <div className="pt-2">
                <a
                  href={LINKEDIN_CURATED.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-blue-500 transition-colors"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>Open LinkedIn ({LINKEDIN_CURATED.handle})</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                Selected Project Highlights &amp; Announcements (Curated / Editable)
              </p>
              <div className="divide-y divide-slate-200 dark:divide-white/10 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#080A10]">
                {LINKEDIN_CURATED.selectedPosts.map((post) => (
                  <div key={post.title} className="p-4 sm:p-5 space-y-1.5">
                    <div className="flex items-start justify-between gap-3">
                      <h4 className="font-display text-sm sm:text-base font-semibold text-slate-900 dark:text-white">
                        {post.title}
                      </h4>
                      <a
                        href={post.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline shrink-0"
                      >
                        Repo ↗
                      </a>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {post.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
