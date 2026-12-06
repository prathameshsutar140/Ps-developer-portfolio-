import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Code2, ExternalLink, FolderGit2, Layers, Search, X } from 'lucide-react';
import { PROJECTS } from '../../data/portfolioData';
import type { ProjectCategory, ProjectItem } from '../../types/portfolio';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
  techFilter: string;
  onClearTechFilter: () => void;
}

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Flagship',
  'AI & Full-Stack',
  '3D & Games',
  'Academic & Systems',
];

function ProjectThumbnail({ project }: { project: ProjectItem }) {
  const [imgError, setImgError] = useState(false);

  if (!project.thumbnail || imgError) {
    return (
      <div className="aspect-[4/3] w-full rounded-xl border border-slate-200 dark:border-white/10 bg-gradient-to-br from-slate-100 via-slate-50 to-blue-50/70 dark:from-[#101422] dark:via-[#0B0E17] dark:to-[#13192C] p-6 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
          <span>{project.repoName}</span>
          <Code2 className="h-4 w-4 text-blue-600 dark:text-blue-400" />
        </div>
        <div className="space-y-1.5">
          <p className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            {project.name}
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            {project.technologies.slice(0, 3).join(' · ')}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="aspect-[4/3] w-full rounded-xl overflow-hidden border border-slate-200 dark:border-white/10 bg-slate-900">
      <img
        src={project.thumbnail}
        alt={`${project.name} project preview`}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setImgError(true)}
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
      />
    </div>
  );
}

export function ProjectsSection({
  onSelectProject,
  techFilter,
  onClearTechFilter,
}: ProjectsSectionProps) {
  const [category, setCategory] = useState<ProjectCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const effectiveQuery = (techFilter || searchQuery).trim().toLowerCase();

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((project) => {
      const matchesCat =
        category === 'All' ||
        (category === 'Flagship' ? project.featured : project.category === category);
      if (!matchesCat) return false;
      if (!effectiveQuery) return true;
      return (
        project.name.toLowerCase().includes(effectiveQuery) ||
        project.shortDescription.toLowerCase().includes(effectiveQuery) ||
        project.technologies.some((t) => t.toLowerCase().includes(effectiveQuery))
      );
    });
  }, [category, effectiveQuery]);

  const featuredShowcase = filteredProjects.filter((p) => p.category !== 'Academic & Systems');
  const academicArchive = filteredProjects.filter((p) => p.category === 'Academic & Systems');

  return (
    <section
      id="projects"
      className="border-b border-slate-200 dark:border-white/10 bg-white dark:bg-[#080A0F] py-20 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-blue-600 dark:text-blue-400 mb-2">
              03. Selected Works &amp; Academic Archive
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              Verified projects built across web, 3D, AI &amp; C/C++.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400">
              Every repository link, technology stack, and live demo URL below is verified directly
              from my public GitHub repositories.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={techFilter || searchQuery}
              onChange={(e) => {
                if (techFilter) onClearTechFilter();
                setSearchQuery(e.target.value);
              }}
              placeholder="Filter by project or stack..."
              aria-label="Filter projects by name or technology"
              className="w-full rounded-xl border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-[#0D1018] pl-9 pr-8 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-blue-500 focus:outline-none"
            />
            {(techFilter || searchQuery) && (
              <button
                type="button"
                onClick={() => {
                  onClearTechFilter();
                  setSearchQuery('');
                }}
                aria-label="Clear project filter"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Bar */}
        <div className="mb-10 flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                category === cat
                  ? 'border-blue-600 bg-blue-600 text-white'
                  : 'border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0D1018] text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-white/25'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0D1018] p-10 text-center">
            <p className="text-sm text-slate-600 dark:text-slate-300 mb-3">
              No verified projects match &ldquo;{effectiveQuery}&rdquo; in this category.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('All');
                setSearchQuery('');
                onClearTechFilter();
              }}
              className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500 cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Featured Showcase Grid */}
        {featuredShowcase.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredShowcase.map((project, idx) => (
              <motion.article
                key={project.slug}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.36, delay: Math.min(idx * 0.05, 0.25), ease: [0.16, 1, 0.3, 1] }}
                className={`group rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-[#0C0E15] p-5 sm:p-6 hover:border-blue-500/45 transition-colors flex flex-col justify-between gap-5 ${
                  idx === 0 && category === 'All' && !effectiveQuery ? 'md:col-span-2 lg:grid lg:grid-cols-12 lg:gap-8 lg:items-center' : ''
                }`}
              >
                <div className={idx === 0 && category === 'All' && !effectiveQuery ? 'lg:col-span-6' : ''}>
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-500 rounded-xl"
                  >
                    <ProjectThumbnail project={project} />
                  </button>
                </div>

                <div
                  className={`flex flex-col justify-between gap-4 ${
                    idx === 0 && category === 'All' && !effectiveQuery ? 'lg:col-span-6' : ''
                  }`}
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span>{project.accentLabel}</span>
                      <span className="font-mono tabular-nums">{project.year}</span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="text-left hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
                      >
                        {project.name}
                      </button>
                    </h3>

                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {project.shortDescription}
                    </p>

                    <p className="text-xs font-mono text-slate-500 dark:text-slate-400 pt-1">
                      {project.technologies.join(' · ')}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-200/80 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-4 text-xs font-medium">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                      >
                        <FolderGit2 className="h-3.5 w-3.5" />
                        <span>Repository</span>
                      </a>
                      {project.liveDemoUrl && (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-blue-600 dark:text-blue-400 hover:underline"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>Live Demo</span>
                        </a>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-[#121622] px-3.5 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:border-blue-500/50 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>View Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}

        {/* Academic & Systems Projects Sub-Section */}
        {academicArchive.length > 0 && (
          <div className="mt-14 pt-12 border-t border-slate-200 dark:border-white/10">
            <div className="flex items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-2.5">
                <Layers className="h-4 w-4 text-violet-600 dark:text-violet-400" />
                <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                  Academic &amp; Foundational Builds
                </h3>
              </div>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                C · C++ · HTML/CSS · WebRTC
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {academicArchive.map((project) => (
                <div
                  key={project.slug}
                  className="rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-[#0C0E15] p-5 flex flex-col justify-between gap-4 hover:border-blue-500/40 transition-colors"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span>{project.accentLabel}</span>
                    </div>
                    <h4 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                      {project.name}
                    </h4>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {project.shortDescription}
                    </p>
                    <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                      {project.technologies.join(' · ')}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-200/70 dark:border-white/10 flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-3">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400"
                      >
                        GitHub ↗
                      </a>
                      {project.liveDemoUrl && (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-blue-600 dark:text-blue-400 hover:underline"
                        >
                          Live ↗
                        </a>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                    >
                      Details →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
