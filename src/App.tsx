import { useCallback, useEffect, useState } from 'react';
import { PROJECTS } from './data/portfolioData';
import type { ProjectItem } from './types/portfolio';
import { useTheme } from './hooks/useTheme';
import { useGitHubData } from './hooks/useGitHubData';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { LoadingScreen } from './components/common/LoadingScreen';
import { CustomCursor } from './components/common/CustomCursor';
import { BackToTop } from './components/common/BackToTop';
import { CommandPalette } from './components/common/CommandPalette';
import { NotFoundView } from './components/common/NotFoundView';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { RecruiterAndReadmeSection } from './components/sections/RecruiterAndReadmeSection';
import { AboutSection } from './components/sections/AboutSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { GitHubSection } from './components/sections/GitHubSection';
import { LinkedInAndAchievementsSection } from './components/sections/LinkedInAndAchievementsSection';
import { ContactSection } from './components/sections/ContactSection';
import { ProjectDetailModal } from './components/projects/ProjectDetailModal';
import { ResumeModal } from './components/modals/ResumeModal';

function resolveRouteState(): { notFound: boolean; projectSlug: string | null } {
  const path = window.location.pathname;
  const hash = window.location.hash;

  if (hash.startsWith('#/projects/')) {
    const slug = hash.replace('#/projects/', '').trim();
    const match = PROJECTS.find((p) => p.slug === slug);
    if (match) return { notFound: false, projectSlug: match.slug };
    return { notFound: true, projectSlug: null };
  }

  if (path !== '/' && path !== '/index.html') {
    const projectMatch = path.match(/^\/projects\/([a-z0-9-]+)\/?$/i);
    if (projectMatch) {
      const match = PROJECTS.find((p) => p.slug === projectMatch[1]);
      if (match) return { notFound: false, projectSlug: match.slug };
    }
    return { notFound: true, projectSlug: null };
  }

  return { notFound: false, projectSlug: null };
}

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const { data: githubData, loading: githubLoading, error: githubError, refresh: refreshGithub } =
    useGitHubData();

  const [commandOpen, setCommandOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [techFilter, setTechFilter] = useState('');
  const [contactSubjectPrefill, setContactSubjectPrefill] = useState('');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(() => {
    const { projectSlug } = resolveRouteState();
    return projectSlug ? PROJECTS.find((p) => p.slug === projectSlug) ?? null : null;
  });
  const [isNotFound, setIsNotFound] = useState<boolean>(() => resolveRouteState().notFound);

  // Sync Cmd+K / Ctrl+K shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Sync browser back/forward & hash changes
  useEffect(() => {
    const onPopOrHash = () => {
      const state = resolveRouteState();
      setIsNotFound(state.notFound);
      setSelectedProject(
        state.projectSlug ? PROJECTS.find((p) => p.slug === state.projectSlug) ?? null : null,
      );
    };
    window.addEventListener('popstate', onPopOrHash);
    window.addEventListener('hashchange', onPopOrHash);
    return () => {
      window.removeEventListener('popstate', onPopOrHash);
      window.removeEventListener('hashchange', onPopOrHash);
    };
  }, []);

  const handleOpenProject = useCallback((project: ProjectItem) => {
    setSelectedProject(project);
    setIsNotFound(false);
    window.history.pushState(null, '', `#/projects/${project.slug}`);
  }, []);

  const handleCloseProject = useCallback(() => {
    setSelectedProject(null);
    if (window.location.hash.startsWith('#/projects/')) {
      window.history.pushState(null, '', '/');
    }
  }, []);

  const handleNavigateHome = useCallback(() => {
    setIsNotFound(false);
    setSelectedProject(null);
    if (window.location.pathname !== '/' || window.location.hash.startsWith('#/projects/')) {
      window.history.pushState(null, '', '/');
    }
  }, []);

  const handleJumpToSection = useCallback(
    (selector: string) => {
      handleNavigateHome();
      window.setTimeout(() => {
        document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
      }, 20);
    },
    [handleNavigateHome],
  );

  const handleSelectTechFilter = useCallback(
    (techName: string) => {
      setTechFilter(techName);
      handleJumpToSection('#projects');
    },
    [handleJumpToSection],
  );

  const handleRequestInterview = useCallback(() => {
    setContactSubjectPrefill('Internship / Junior Developer Interview Opportunity');
    handleJumpToSection('#contact');
  }, [handleJumpToSection]);

  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#06070A] text-slate-900 dark:text-slate-100">
        <LoadingScreen />
        <CustomCursor />

        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenCommandPalette={() => setCommandOpen(true)}
          onOpenResume={() => setResumeOpen(true)}
          onNavigateHome={handleNavigateHome}
        />

        {isNotFound ? (
          <NotFoundView onGoHome={handleNavigateHome} />
        ) : (
          <main className="flex-1">
            <HeroSection
              theme={theme}
              onToggleTheme={toggleTheme}
              onOpenCommandPalette={() => setCommandOpen(true)}
              onOpenResume={() => setResumeOpen(true)}
              onRequestInterview={handleRequestInterview}
              githubData={githubData}
            />
            <RecruiterAndReadmeSection
              githubData={githubData}
              onRequestInterview={handleRequestInterview}
              onOpenResume={() => setResumeOpen(true)}
            />
            <AboutSection />
            <SkillsSection onSelectTechFilter={handleSelectTechFilter} />
            <ProjectsSection
              onSelectProject={handleOpenProject}
              techFilter={techFilter}
              onClearTechFilter={() => setTechFilter('')}
            />
            <GitHubSection
              data={githubData}
              loading={githubLoading}
              error={githubError}
              onRefresh={refreshGithub}
            />
            <LinkedInAndAchievementsSection />
            <ContactSection prefilledSubject={contactSubjectPrefill} />
          </main>
        )}

        <Footer
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenCommandPalette={() => setCommandOpen(true)}
          onOpenResume={() => setResumeOpen(true)}
        />

        <BackToTop />

        <CommandPalette
          open={commandOpen}
          onClose={() => setCommandOpen(false)}
          theme={theme}
          onToggleTheme={toggleTheme}
          onSelectProject={handleOpenProject}
          onOpenResume={() => setResumeOpen(true)}
          onJumpToSection={handleJumpToSection}
        />

        <ProjectDetailModal project={selectedProject} onClose={handleCloseProject} />
        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      </div>
    </ErrorBoundary>
  );
}
