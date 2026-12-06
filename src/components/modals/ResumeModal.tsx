import { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import { PERSONAL_IDENTITY, PROJECTS, SKILLS } from '../../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const featured = PROJECTS.filter((p) => p.featured).slice(0, 6);
  const familiarSkills = SKILLS.filter((s) => s.stage === 'familiar').map((s) => s.name);
  const learningSkills = SKILLS.filter((s) => s.stage === 'learning').map((s) => s.name);

  const handleDownloadHtml = () => {
    const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>Prathamesh Sutar — Resume</title>
<style>
  body { font-family: system-ui, -apple-system, sans-serif; color: #0f172a; max-width: 820px; margin: 40px auto; padding: 0 24px; line-height: 1.55; }
  h1 { margin: 0 0 4px; font-size: 28px; }
  h2 { font-size: 14px; text-transform: uppercase; letter-spacing: 0.08em; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px; margin-top: 24px; }
  .meta { color: #475569; font-size: 13px; margin-bottom: 16px; }
  .item { margin-bottom: 12px; }
  .item strong { font-size: 15px; }
  .sub { font-size: 13px; color: #334155; }
  ul { margin: 6px 0 0 18px; padding: 0; font-size: 13px; }
</style>
</head>
<body>
  <h1>${PERSONAL_IDENTITY.name}</h1>
  <div class="meta">
    ${PERSONAL_IDENTITY.headline}<br />
    ${PERSONAL_IDENTITY.location} · ${PERSONAL_IDENTITY.publicEmail}<br />
    GitHub: ${PERSONAL_IDENTITY.githubUrl} · LinkedIn: ${PERSONAL_IDENTITY.linkedinUrl}
  </div>
  <h2>Profile Summary</h2>
  <p>${PERSONAL_IDENTITY.aboutParagraphs[0]} ${PERSONAL_IDENTITY.aboutParagraphs[2]}</p>
  <h2>Education</h2>
  <div class="item">
    <strong>${PERSONAL_IDENTITY.education.program}</strong><br />
    <span class="sub">${PERSONAL_IDENTITY.education.institution} (${PERSONAL_IDENTITY.education.curriculum})</span>
  </div>
  <h2>Technical Skills</h2>
  <p class="sub"><strong>Familiar &amp; Project-Applied:</strong> ${familiarSkills.join(', ')}</p>
  <p class="sub"><strong>Currently Learning:</strong> ${learningSkills.join(', ')}</p>
  <h2>Selected Projects (Verified on GitHub)</h2>
  ${featured
    .map(
      (p) => `<div class="item">
    <strong>${p.name}</strong> — <span class="sub">${p.technologies.join(', ')}</span><br />
    <span class="sub">${p.shortDescription}</span><br />
    <span class="sub">GitHub: ${p.githubUrl}${p.liveDemoUrl ? ` · Live: ${p.liveDemoUrl}` : ''}</span>
  </div>`,
    )
    .join('')}
  <h2>Competitions &amp; Milestones</h2>
  <ul>
    <li>Tech-Master 2K26 — District-Level C Programming Competition (Participation Highlight — confirm event certificate details)</li>
    <li>50+ public repositories published on GitHub across C, C++, Python, and Web Development</li>
  </ul>
</body>
</html>`;

    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Prathamesh_Sutar_Resume.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Prathamesh Sutar Resume"
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl rounded-2xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#0B0E15] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="no-print flex items-center justify-between gap-4 border-b border-slate-200 dark:border-white/10 px-6 py-4">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Resume Preview
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Strictly verified student developer resume · Print to PDF or download HTML
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-white/15 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-blue-500/50 cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadHtml}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-blue-500 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="rounded-lg p-1.5 text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto p-6 sm:p-8 space-y-6 text-slate-800 dark:text-slate-200">
          <div className="border-b border-slate-200 dark:border-white/10 pb-4">
            <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              {PERSONAL_IDENTITY.name}
            </h3>
            <p className="text-sm text-blue-600 dark:text-blue-400 mt-0.5">
              {PERSONAL_IDENTITY.headline}
            </p>
            <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-2">
              {PERSONAL_IDENTITY.location} · {PERSONAL_IDENTITY.publicEmail} · github.com/
              {PERSONAL_IDENTITY.githubUsername}
            </p>
          </div>

          <div className="space-y-1.5">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500">
              Education
            </h4>
            <p className="text-sm font-semibold text-slate-900 dark:text-white">
              {PERSONAL_IDENTITY.education.program}
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              {PERSONAL_IDENTITY.education.institution} · {PERSONAL_IDENTITY.education.curriculum}
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500">
              Technical Skills
            </h4>
            <p className="text-xs leading-relaxed">
              <strong className="text-slate-900 dark:text-white">Familiar:</strong>{' '}
              {familiarSkills.join(' · ')}
            </p>
            <p className="text-xs leading-relaxed">
              <strong className="text-slate-900 dark:text-white">Currently Learning:</strong>{' '}
              {learningSkills.join(' · ')}
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500">
              Selected Projects
            </h4>
            <div className="space-y-3">
              {featured.map((p) => (
                <div key={p.slug} className="text-xs space-y-0.5">
                  <div className="flex items-center justify-between gap-2">
                    <strong className="text-sm text-slate-900 dark:text-white">{p.name}</strong>
                    <span className="font-mono text-slate-500">
                      {p.technologies.slice(0, 4).join(', ')}
                    </span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300">{p.shortDescription}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500">
              Competitions &amp; Editable Fields
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              • Tech-Master 2K26 — District-Level C Programming Competition (Participation highlight; attach verified certificate details).
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              • [Editable Placeholder]: Add phone number or additional academic workshop certificates before external submission.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
