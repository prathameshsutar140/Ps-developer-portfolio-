import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  Box,
  Code2,
  Cpu,
  Database,
  Layers,
  Sparkles,
  Terminal,
  Wrench,
} from 'lucide-react';
import { SKILLS } from '../../data/portfolioData';
import type { SkillCategory, SkillItem } from '../../types/portfolio';

interface SkillsSectionProps {
  onSelectTechFilter?: (techName: string) => void;
}

const CATEGORIES: SkillCategory[] = [
  'All',
  'Programming',
  'Frontend',
  'Backend & Databases',
  'Tools & Platforms',
];

function getSkillIcon(skill: SkillItem) {
  switch (skill.category) {
    case 'Programming':
      return <Cpu className="h-4 w-4 text-blue-600 dark:text-blue-400" />;
    case 'Frontend':
      return skill.name.includes('Three.js') ? (
        <Box className="h-4 w-4 text-violet-600 dark:text-violet-400" />
      ) : (
        <Layers className="h-4 w-4 text-blue-600 dark:text-blue-400" />
      );
    case 'Backend & Databases':
      return <Database className="h-4 w-4 text-violet-600 dark:text-violet-400" />;
    case 'Tools & Platforms':
      return skill.name.includes('AI') ? (
        <Sparkles className="h-4 w-4 text-violet-600 dark:text-violet-400" />
      ) : (
        <Wrench className="h-4 w-4 text-blue-600 dark:text-blue-400" />
      );
    default:
      return <Code2 className="h-4 w-4" />;
  }
}

export function SkillsSection({ onSelectTechFilter }: SkillsSectionProps) {
  const [category, setCategory] = useState<SkillCategory>('All');
  const [stageFilter, setStageFilter] = useState<'all' | 'familiar' | 'learning'>('all');

  const filtered = useMemo(() => {
    return SKILLS.filter((item) => {
      const catMatch = category === 'All' || item.category === category;
      const stageMatch = stageFilter === 'all' || item.stage === stageFilter;
      return catMatch && stageMatch;
    });
  }, [category, stageFilter]);

  const familiarCount = SKILLS.filter((s) => s.stage === 'familiar').length;
  const learningCount = SKILLS.filter((s) => s.stage === 'learning').length;

  return (
    <section
      id="skills"
      className="border-b border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#06070A] py-20 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-blue-600 dark:text-blue-400 mb-2">
              02. Technical Skills
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              Technologies verified through real builds.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400">
              Separated honestly between familiar, project-applied technologies ({familiarCount}) and
              areas I am actively learning and exploring ({learningCount})—no arbitrary percentage bars.
            </p>
          </div>

          {/* Stage Segmented Toggle */}
          <div className="inline-flex items-center gap-1 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0D1018] p-1 self-start lg:self-auto">
            {(
              [
                { id: 'all', label: 'All Skills' },
                { id: 'familiar', label: 'Familiar' },
                { id: 'learning', label: 'Currently Learning' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStageFilter(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  stageFilter === tab.id
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mb-8 flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                category === cat
                  ? 'border-blue-600 bg-blue-600/10 text-blue-700 dark:border-blue-400 dark:bg-blue-500/15 dark:text-blue-300'
                  : 'border-slate-200 dark:border-white/10 bg-white dark:bg-[#0D1018] text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-white/25'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Interactive Skill Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((skill, idx) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.3, delay: Math.min(idx * 0.03, 0.24), ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -2 }}
              className="group rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0C0E15] p-5 hover:border-blue-500/40 transition-colors flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 dark:bg-white/5 shrink-0">
                      {getSkillIcon(skill)}
                    </span>
                    <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white truncate">
                      {skill.name}
                    </h3>
                  </div>
                  <span
                    className={`text-[11px] font-mono shrink-0 ${
                      skill.stage === 'familiar'
                        ? 'text-blue-600 dark:text-blue-400'
                        : 'text-violet-600 dark:text-violet-400'
                    }`}
                  >
                    {skill.stage === 'familiar' ? 'Applied' : 'Learning'}
                  </span>
                </div>

                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {skill.category}
                </p>

                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {skill.summary}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-white/10 flex items-center justify-between gap-2 text-xs">
                <span className="text-slate-500 dark:text-slate-400 truncate">
                  <Terminal className="inline h-3 w-3 mr-1 align-text-bottom" />
                  {skill.appliedIn.slice(0, 2).join(' · ')}
                </span>
                {onSelectTechFilter && (
                  <button
                    type="button"
                    onClick={() => onSelectTechFilter(skill.name.split(' ')[0])}
                    className="font-medium text-blue-600 dark:text-blue-400 hover:underline shrink-0 cursor-pointer"
                  >
                    Projects →
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
