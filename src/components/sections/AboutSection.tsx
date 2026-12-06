import { motion } from 'motion/react';
import { BookOpen, Compass, GraduationCap, MapPin } from 'lucide-react';
import { PERSONAL_IDENTITY } from '../../data/portfolioData';

const JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Core Programming & Logic',
    detail:
      'Started with C and C++ fundamentals—implementing pointers, linked lists, stacks, queues, sorting, and object-oriented console systems.',
  },
  {
    step: '02',
    title: 'Interactive Web & Game Loops',
    detail:
      'Moved into HTML5, CSS3, Canvas, Web Audio synthesis, and JavaScript dashboards like FlowVault, Brain Matcher, and Student ID Generator.',
  },
  {
    step: '03',
    title: 'Python Automation & Bots',
    detail:
      'Built Telegram productivity assistants (Prathamesh OS Bot) backed by SQLite to automate personal tasks and reminders.',
  },
  {
    step: '04',
    title: 'React, TypeScript, 3D & AI',
    detail:
      'Now building full-stack React 19, TypeScript, Express, Three.js WebGL, and Gemini-powered educational apps like AlgoViz Pro, CodeBuddy AI, and GitHub City 3D.',
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-slate-200 dark:border-white/10 bg-white dark:bg-[#080A0F] py-20 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 max-w-2xl">
          <p className="text-xs font-mono text-blue-600 dark:text-blue-400 mb-2">
            01. About Me
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Building with curiosity, learning by shipping real software.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Biography & Philosophy */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="space-y-4 text-[15px] leading-[1.7] text-slate-700 dark:text-slate-300">
              {PERSONAL_IDENTITY.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Education Summary Block */}
            <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0D1018] p-6 space-y-3">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-900 dark:text-white">
                <GraduationCap className="h-4 w-4 text-blue-600 dark:text-blue-400 shrink-0" />
                <span>Education</span>
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                  {PERSONAL_IDENTITY.education.institution}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                  {PERSONAL_IDENTITY.education.program}
                </p>
                <p className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" />
                    {PERSONAL_IDENTITY.location}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{PERSONAL_IDENTITY.education.curriculum}</span>
                </p>
              </div>
            </div>

            {/* Interests & Learning Goals */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-white">
                  <Compass className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                  <span>Areas of Interest</span>
                </div>
                <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
                  {PERSONAL_IDENTITY.interests.map((interest) => (
                    <li key={interest} className="flex items-center gap-2">
                      <span className="text-blue-600 dark:text-blue-400 font-mono text-xs">/</span>
                      <span>{interest}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-white">
                  <BookOpen className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400" />
                  <span>Current Learning Goals</span>
                </div>
                <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
                  {PERSONAL_IDENTITY.learningGoals.map((goal) => (
                    <li key={goal} className="flex items-start gap-2">
                      <span className="text-violet-600 dark:text-violet-400 font-mono text-xs mt-0.5">
                        →
                      </span>
                      <span>{goal}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Visual Developer Journey Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0D1018] p-6 sm:p-8"
          >
            <div className="flex items-center justify-between gap-4 pb-5 mb-6 border-b border-slate-200 dark:border-white/10">
              <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                Developer Journey
              </h3>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                Progressive Growth
              </span>
            </div>

            <ol className="space-y-6">
              {JOURNEY_STEPS.map((item, idx) => (
                <li
                  key={item.step}
                  className={
                    idx < JOURNEY_STEPS.length - 1
                      ? 'pb-6 border-b border-slate-200/70 dark:border-white/10'
                      : ''
                  }
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs font-semibold text-blue-600 dark:text-blue-400 tabular-nums shrink-0">
                      {item.step}
                    </span>
                    <div className="space-y-1.5">
                      <h4 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                        {item.title}
                      </h4>
                      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
