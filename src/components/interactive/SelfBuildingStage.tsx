import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  CheckCircle2,
  Hammer,
  MousePointer2,
  Paintbrush,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import type { ThemeMode } from '../../types/portfolio';

interface SelfBuildingStageProps {
  theme: ThemeMode;
  publicReposCount?: number;
}

type StageMode = 'cursors' | 'crew';
type AccentChoice = 'blue' | 'violet' | 'emerald';

const ACCENT_MAP: Record<
  AccentChoice,
  { name: string; hex: string; border: string; bg: string; text: string }
> = {
  blue: {
    name: 'Cobalt',
    hex: '#2563EB',
    border: 'border-blue-500/50',
    bg: 'bg-blue-600',
    text: 'text-blue-600 dark:text-blue-400',
  },
  violet: {
    name: 'Violet',
    hex: '#7C3AED',
    border: 'border-violet-500/50',
    bg: 'bg-violet-600',
    text: 'text-violet-600 dark:text-violet-400',
  },
  emerald: {
    name: 'Emerald',
    hex: '#059669',
    border: 'border-emerald-500/50',
    bg: 'bg-emerald-600',
    text: 'text-emerald-600 dark:text-emerald-400',
  },
};

const CODE_LINES = [
  'const engineer = {',
  '  name: "Prathamesh Sutar",',
  '  college: "S.E.S. Polytechnic",',
  '  stack: ["C", "C++", "React", "TS"],',
  '  shipped: "Live Web & AI Apps"',
  '};',
];

interface Worker {
  x: number;
  y: number;
  vx: number;
  role: 'welder' | 'painter' | 'carrier';
  hatColor: string;
  phase: number;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
}

function TinyCrewCanvas({
  theme,
  accentHex,
  replayKey,
  onProgressChange,
}: {
  theme: ThemeMode;
  accentHex: string;
  replayKey: number;
  onProgressChange: (blocksBuilt: number) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sparksRef = useRef<Spark[]>([]);
  const workersRef = useRef<Worker[]>([]);
  const accentRef = useRef(accentHex);
  const themeRef = useRef(theme);
  const progressRef = useRef(0);

  useEffect(() => {
    accentRef.current = accentHex;
  }, [accentHex]);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    progressRef.current = 0;
    onProgressChange(0);
  }, [replayKey, onProgressChange]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      progressRef.current = 1;
      onProgressChange(4);
    }

    const initWorkers = (w: number, h: number) => {
      const groundY = h - 38;
      workersRef.current = [
        { x: w * 0.14, y: groundY, vx: 0.72, role: 'carrier', hatColor: '#F59E0B', phase: 0 },
        { x: w * 0.36, y: groundY - 78, vx: 0.55, role: 'welder', hatColor: '#3B82F6', phase: 1.4 },
        { x: w * 0.62, y: groundY - 78, vx: -0.58, role: 'painter', hatColor: '#8B5CF6', phase: 2.3 },
        { x: w * 0.8, y: groundY, vx: -0.66, role: 'welder', hatColor: '#10B981', phase: 0.8 },
        { x: w * 0.48, y: groundY - 152, vx: 0.48, role: 'painter', hatColor: '#F59E0B', phase: 3.1 },
      ];
    };

    let width = canvas.parentElement?.clientWidth || 480;
    let height = canvas.parentElement?.clientHeight || 340;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      if (!canvas.parentElement) return;
      width = canvas.parentElement.clientWidth || 480;
      height = canvas.parentElement.clientHeight || 340;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (workersRef.current.length === 0) initWorkers(width, height);
    };

    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    let rafId = 0;
    let lastTime = performance.now();
    let lastReportedBlocks = -1;

    const drawPixelWorker = (wk: Worker, t: number, isDark: boolean) => {
      const bob = Math.sin(t * 9 + wk.phase) * 1.5;
      const x = Math.round(wk.x);
      const y = Math.round(wk.y + bob);

      // Shadow
      ctx.fillStyle = isDark ? 'rgba(0,0,0,0.45)' : 'rgba(15,23,42,0.16)';
      ctx.fillRect(x - 6, Math.round(wk.y) + 12, 12, 3);

      // Boots / legs animated
      const step = Math.sin(t * 11 + wk.phase) * 2;
      ctx.fillStyle = isDark ? '#94A3B8' : '#334155';
      ctx.fillRect(x - 4, y + 6, 3, 6 + (step > 0 ? 1 : 0));
      ctx.fillRect(x + 1, y + 6, 3, 6 + (step < 0 ? 1 : 0));

      // Vest body
      ctx.fillStyle = wk.role === 'painter' ? accentRef.current : '#F59E0B';
      ctx.fillRect(x - 5, y - 2, 10, 9);

      // Head
      ctx.fillStyle = '#FCD34D';
      ctx.fillRect(x - 3, y - 8, 6, 6);

      // Hardhat
      ctx.fillStyle = wk.hatColor;
      ctx.fillRect(x - 5, y - 11, 10, 3);
      ctx.fillRect(x - 3, y - 13, 6, 2);

      // Tool in hand
      const dir = wk.vx >= 0 ? 1 : -1;
      if (wk.role === 'painter') {
        ctx.fillStyle = accentRef.current;
        ctx.fillRect(x + dir * 6, y - 5, 4, 6);
      } else if (wk.role === 'welder') {
        ctx.fillStyle = '#E2E8F0';
        ctx.fillRect(x + dir * 5, y, 5, 2);
      } else {
        ctx.fillStyle = '#38BDF8';
        ctx.fillRect(x - 4, y - 16, 8, 4);
      }
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const t = now / 1000;
      const isDark = themeRef.current === 'dark';

      if (!reducedMotion && progressRef.current < 1) {
        progressRef.current = Math.min(1, progressRef.current + dt * 0.22);
      }
      const blocksBuilt = Math.min(4, Math.floor(progressRef.current * 4.2));
      if (blocksBuilt !== lastReportedBlocks) {
        lastReportedBlocks = blocksBuilt;
        onProgressChange(blocksBuilt);
      }

      ctx.clearRect(0, 0, width, height);

      // Subtle blueprint grid
      ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.08)' : 'rgba(15,23,42,0.06)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < width; gx += 32) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, height);
        ctx.stroke();
      }
      for (let gy = 0; gy < height; gy += 32) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(width, gy);
        ctx.stroke();
      }

      const groundY = height - 26;
      const cardX = Math.max(46, width * 0.14);
      const cardW = Math.min(width - cardX * 2, 340);
      const cardY = Math.max(48, height * 0.17);
      const cardH = groundY - cardY - 12;

      // Tower Crane on the left
      const craneX = Math.max(20, cardX - 24);
      ctx.strokeStyle = isDark ? '#475569' : '#94A3B8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(craneX, groundY);
      ctx.lineTo(craneX, 24);
      ctx.lineTo(craneX + cardW * 0.72, 24);
      ctx.stroke();
      // Crane diagonal brace
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(craneX, 46);
      ctx.lineTo(craneX + 36, 24);
      ctx.stroke();

      // Animated crane hook swinging gently
      const hookX = craneX + 42 + ((Math.sin(t * 0.9) + 1) * 0.5) * (cardW * 0.52);
      const hookY = 24 + 18 + Math.sin(t * 2) * 5;
      ctx.strokeStyle = accentRef.current;
      ctx.beginPath();
      ctx.moveTo(hookX, 24);
      ctx.lineTo(hookX, hookY);
      ctx.stroke();
      ctx.fillStyle = '#F59E0B';
      ctx.fillRect(hookX - 4, hookY, 8, 5);

      // Ground platform
      ctx.fillStyle = isDark ? '#1E293B' : '#CBD5E1';
      ctx.fillRect(16, groundY, width - 32, 3);

      // Scaffolding levels behind the card
      ctx.strokeStyle = isDark ? 'rgba(100,116,139,0.4)' : 'rgba(100,116,139,0.35)';
      ctx.lineWidth = 1;
      const midLevelY = groundY - 78;
      const topLevelY = groundY - 152;
      [midLevelY, topLevelY].forEach((ly) => {
        if (ly > cardY - 10) {
          ctx.beginPath();
          ctx.moveTo(cardX - 16, ly + 12);
          ctx.lineTo(cardX + cardW + 16, ly + 12);
          ctx.stroke();
        }
      });

      // Outer wireframe frame being built
      ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.16)' : 'rgba(15,23,42,0.14)';
      ctx.strokeRect(cardX, cardY, cardW, cardH);

      // 4 Construction Blocks (Header, Identity, Stack, Live Badge)
      const blockDefs = [
        {
          y: cardY + 12,
          h: 34,
          title: 'PRATHAMESH SUTAR',
          sub: 'Computer Engineering · Solapur',
          threshold: 0.15,
        },
        {
          y: cardY + 54,
          h: 44,
          title: 'Creative Developer & AI Builder',
          sub: 'Turning ideas into interactive digital experiences',
          threshold: 0.4,
        },
        {
          y: cardY + 106,
          h: 38,
          title: 'C · C++ · React 19 · TypeScript · Python',
          sub: '53+ Verified GitHub Repositories',
          threshold: 0.65,
        },
        {
          y: cardY + 152,
          h: 32,
          title: 'Ready for Internships & SWE Roles',
          sub: 'Click anywhere on stage to weld & paint',
          threshold: 0.88,
        },
      ];

      blockDefs.forEach((blk, idx) => {
        if (blk.y + blk.h > groundY - 4) return;
        const localProgress = Math.max(0, Math.min(1, (progressRef.current - blk.threshold + 0.25) / 0.25));
        if (localProgress <= 0) {
          // Dashed wireframe placeholder
          ctx.save();
          ctx.setLineDash([4, 4]);
          ctx.strokeStyle = isDark ? 'rgba(148,163,184,0.25)' : 'rgba(100,116,139,0.3)';
          ctx.strokeRect(cardX + 12, blk.y, cardW - 24, blk.h);
          ctx.restore();
          return;
        }

        const dropOffset = (1 - localProgress) * -18;
        ctx.save();
        ctx.globalAlpha = localProgress;
        ctx.fillStyle = isDark ? '#111624' : '#FFFFFF';
        ctx.fillRect(cardX + 12, blk.y + dropOffset, cardW - 24, blk.h);

        ctx.strokeStyle = idx === 0 ? accentRef.current : isDark ? 'rgba(255,255,255,0.14)' : 'rgba(15,23,42,0.12)';
        ctx.strokeRect(cardX + 12, blk.y + dropOffset, cardW - 24, blk.h);

        // Painted left stripe inside card
        ctx.fillStyle = accentRef.current;
        ctx.fillRect(cardX + 12, blk.y + dropOffset, 3, blk.h);

        ctx.fillStyle = isDark ? '#F8FAFC' : '#0F172A';
        ctx.font = '600 11px "Plus Jakarta Sans", system-ui, sans-serif';
        ctx.fillText(blk.title, cardX + 22, blk.y + dropOffset + 15);

        ctx.fillStyle = isDark ? '#94A3B8' : '#475569';
        ctx.font = '400 10px "JetBrains Mono", monospace';
        ctx.fillText(blk.sub, cardX + 22, blk.y + dropOffset + 29);
        ctx.restore();
      });

      // Update & render pixel workers
      workersRef.current.forEach((wk) => {
        if (!reducedMotion) {
          wk.x += wk.vx;
          const minX = cardX - 10;
          const maxX = cardX + cardW + 10;
          if (wk.x < minX) {
            wk.x = minX;
            wk.vx = Math.abs(wk.vx);
          } else if (wk.x > maxX) {
            wk.x = maxX;
            wk.vx = -Math.abs(wk.vx);
          }

          if (wk.role === 'welder' && Math.random() < 0.12) {
            sparksRef.current.push({
              x: wk.x + (wk.vx >= 0 ? 8 : -8),
              y: wk.y,
              vx: (Math.random() - 0.5) * 2.4,
              vy: -Math.random() * 2.2,
              life: 1,
              color: Math.random() > 0.4 ? '#FBBF24' : accentRef.current,
            });
          }
        }
        drawPixelWorker(wk, t, isDark);
      });

      // Sparks
      sparksRef.current = sparksRef.current.filter((sp) => {
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.vy += 0.08;
        sp.life -= dt * 2.2;
        if (sp.life <= 0) return false;
        ctx.save();
        ctx.globalAlpha = sp.life;
        ctx.fillStyle = sp.color;
        ctx.fillRect(sp.x, sp.y, 2.5, 2.5);
        ctx.restore();
        return true;
      });

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [onProgressChange, replayKey]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    for (let i = 0; i < 12; i++) {
      sparksRef.current.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 3.6,
        vy: -Math.random() * 3.2,
        life: 1,
        color: i % 2 === 0 ? accentRef.current : '#FBBF24',
      });
    }
    if (workersRef.current.length < 10) {
      const roles: Array<Worker['role']> = ['welder', 'painter', 'carrier'];
      const hats = ['#F59E0B', '#3B82F6', '#8B5CF6', '#10B981'];
      workersRef.current.push({
        x,
        y: Math.min(y, (rect.height || 340) - 38),
        vx: (Math.random() > 0.5 ? 1 : -1) * (0.55 + Math.random() * 0.4),
        role: roles[workersRef.current.length % roles.length],
        hatColor: hats[workersRef.current.length % hats.length],
        phase: Math.random() * Math.PI * 2,
      });
    }
  };

  return (
    <canvas
      ref={canvasRef}
      onClick={handleCanvasClick}
      aria-label="Animated tiny pixel builder crew constructing Prathamesh Sutar's developer card"
      className="h-full w-full cursor-crosshair block"
    />
  );
}

export function SelfBuildingStage({ theme, publicReposCount }: SelfBuildingStageProps) {
  const [mode, setMode] = useState<StageMode>('cursors');
  const [accent, setAccent] = useState<AccentChoice>('blue');
  const [stepIndex, setStepIndex] = useState(0);
  const [replayKey, setReplayKey] = useState(0);
  const [crewBlocks, setCrewBlocks] = useState(0);

  useEffect(() => {
    if (mode !== 'cursors') return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setStepIndex(100);
      return;
    }
    setStepIndex(0);
    const interval = window.setInterval(() => {
      setStepIndex((prev) => {
        if (prev >= 100) {
          window.clearInterval(interval);
          return 100;
        }
        return prev + 2;
      });
    }, 65);
    return () => window.clearInterval(interval);
  }, [mode, replayKey]);

  const currentAccent = ACCENT_MAP[accent];
  const typedLinesCount = Math.min(CODE_LINES.length, Math.floor((stepIndex / 75) * CODE_LINES.length));
  const wireframeDone = stepIndex >= 20;
  const codeDone = stepIndex >= 68;
  const themeDone = stepIndex >= 88;
  const buildDone = stepIndex >= 100;

  // Dynamic cursor positions along the self-building timeline
  const layoutCursorPos =
    stepIndex < 25
      ? { x: 18 + stepIndex * 2.2, y: 22 + (stepIndex % 15) }
      : { x: 80, y: 18 };
  const codeCursorPos =
    stepIndex < 25
      ? { x: 24, y: 58 }
      : stepIndex < 75
        ? { x: 22 + ((stepIndex - 25) % 28) * 1.6, y: 42 + typedLinesCount * 5.5 }
        : { x: 74, y: 66 };
  const styleCursorPos =
    stepIndex < 70 ? { x: 78, y: 78 } : stepIndex < 92 ? { x: 56, y: 84 } : { x: 84, y: 28 };

  const handleReplay = () => {
    setReplayKey((k) => k + 1);
  };

  return (
    <div className="relative flex flex-col justify-between h-full min-h-[420px] lg:min-h-[480px] w-full rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0B0D14] overflow-hidden shadow-sm">
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#080A10] px-4 py-2.5">
        <div className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0E111A] p-0.5">
          <button
            type="button"
            onClick={() => setMode('cursors')}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
              mode === 'cursors'
                ? 'bg-blue-600 text-white'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <MousePointer2 className="h-3 w-3" />
            <span>Self-Building Cursors</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('crew')}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
              mode === 'crew'
                ? 'bg-blue-600 text-white'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Hammer className="h-3 w-3" />
            <span>Tiny Builder Crew</span>
          </button>
        </div>

        <button
          type="button"
          onClick={handleReplay}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0E111A] px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-blue-500/40 transition-colors cursor-pointer whitespace-nowrap"
        >
          <RotateCcw className="h-3 w-3" />
          <span>Replay</span>
        </button>
      </div>

      {/* Interactive Stage Body */}
      {mode === 'cursors' ? (
        <div className="relative flex-1 p-4 sm:p-5 flex flex-col justify-between gap-4 bg-editorial-grid overflow-hidden">
          {/* Animated Collaborative Cursors */}
          {!buildDone && (
            <>
              <motion.div
                animate={{ left: `${layoutCursorPos.x}%`, top: `${layoutCursorPos.y}%` }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                aria-hidden="true"
                className="pointer-events-none absolute z-20 flex items-center gap-1"
              >
                <MousePointer2 className="h-3.5 w-3.5 text-blue-500 fill-blue-500" />
                <span className="rounded bg-blue-600 px-1.5 py-0.5 font-mono text-[10px] text-white shadow">
                  Layout
                </span>
              </motion.div>

              <motion.div
                animate={{ left: `${codeCursorPos.x}%`, top: `${codeCursorPos.y}%` }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                aria-hidden="true"
                className="pointer-events-none absolute z-20 flex items-center gap-1"
              >
                <MousePointer2 className="h-3.5 w-3.5 text-violet-500 fill-violet-500" />
                <span className="rounded bg-violet-600 px-1.5 py-0.5 font-mono text-[10px] text-white shadow">
                  Code
                </span>
              </motion.div>

              <motion.div
                animate={{ left: `${styleCursorPos.x}%`, top: `${styleCursorPos.y}%` }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                aria-hidden="true"
                className="pointer-events-none absolute z-20 flex items-center gap-1"
              >
                <MousePointer2 className="h-3.5 w-3.5 text-emerald-500 fill-emerald-500" />
                <span className="rounded bg-emerald-600 px-1.5 py-0.5 font-mono text-[10px] text-white shadow">
                  Style
                </span>
              </motion.div>
            </>
          )}

          {/* Self-assembling Wireframe -> Styled Component Card */}
          <motion.div
            initial={{ opacity: 0.35, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
            className={`relative rounded-xl border transition-colors duration-300 ${
              wireframeDone
                ? `${currentAccent.border} bg-white/95 dark:bg-[#0F131E]/95 shadow-sm`
                : 'border-dashed border-slate-300 dark:border-white/20 bg-slate-50/70 dark:bg-white/[0.02]'
            } p-4 space-y-3`}
          >
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-mono text-slate-500 dark:text-slate-400">
                {wireframeDone ? 'portfolio-card.tsx' : 'drafting wireframe...'}
              </span>
              <span className={`font-mono text-[11px] font-medium ${currentAccent.text}`}>
                {buildDone ? 'Compiled' : `${Math.min(stepIndex, 100)}%`}
              </span>
            </div>

            {/* Live Typing Code Window */}
            <div className="rounded-lg border border-slate-200 dark:border-white/10 bg-slate-900 dark:bg-[#06080D] p-3 font-mono text-[11px] leading-relaxed text-slate-200 min-h-[122px]">
              {CODE_LINES.slice(0, Math.max(1, typedLinesCount)).map((line, i) => (
                <div key={i} className="whitespace-pre-wrap">
                  <span className="text-slate-500 select-none mr-2">{i + 1}</span>
                  <span>{line}</span>
                </div>
              ))}
              {!codeDone && (
                <span className="inline-block h-3.5 w-1.5 bg-blue-400 align-middle ml-1" />
              )}
            </div>

            {/* Rendered Identity Preview */}
            <motion.div
              animate={{ opacity: themeDone ? 1 : 0.45, y: themeDone ? 0 : 4 }}
              transition={{ duration: 0.25 }}
              className="rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#090C14] p-3 flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <p className="font-display text-sm font-semibold text-slate-900 dark:text-white truncate">
                  Prathamesh Sutar
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                  {typeof publicReposCount === 'number'
                    ? `${publicReposCount} verified GitHub repos · Solapur`
                    : 'Computer Engineering · Solapur'}
                </p>
              </div>
              <span
                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-semibold text-white shrink-0 ${currentAccent.bg}`}
              >
                <Sparkles className="h-3 w-3" />
                <span>{currentAccent.name}</span>
              </span>
            </motion.div>
          </motion.div>

          {/* Interactive Color Picker & Build Step Progress */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
              <Paintbrush className="h-3.5 w-3.5 text-slate-400" />
              <span>Pick Accent:</span>
              {(['blue', 'violet', 'emerald'] as const).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setAccent(key)}
                  aria-label={`Select ${ACCENT_MAP[key].name} accent`}
                  className={`h-5 w-5 rounded-full cursor-pointer transition-transform ${
                    accent === key ? 'scale-110 ring-2 ring-offset-2 ring-slate-400 dark:ring-offset-[#0B0D14]' : 'opacity-75 hover:opacity-100'
                  }`}
                  style={{ backgroundColor: ACCENT_MAP[key].hex }}
                />
              ))}
            </div>

            <div className="flex items-center gap-1.5 text-xs font-mono text-slate-500 dark:text-slate-400">
              <CheckCircle2
                className={`h-3.5 w-3.5 ${buildDone ? 'text-emerald-500' : 'text-slate-400'}`}
              />
              <span>
                {buildDone
                  ? 'Self-build complete'
                  : !wireframeDone
                    ? '1. Drawing layout'
                    : !codeDone
                      ? '2. Writing code'
                      : '3. Styling UI'}
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div className="relative flex-1 flex flex-col justify-between bg-slate-50 dark:bg-[#080B12]">
          <div className="relative flex-1 min-h-[320px]">
            <TinyCrewCanvas
              theme={theme}
              accentHex={currentAccent.hex}
              replayKey={replayKey}
              onProgressChange={setCrewBlocks}
            />
          </div>
          <div className="border-t border-slate-200 dark:border-white/10 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs bg-white dark:bg-[#0B0D14]">
            <span className="font-mono text-slate-600 dark:text-slate-300 tabular-nums">
              Tiny Builder Crew · {crewBlocks}/4 blocks assembled
            </span>
            <span className="text-slate-500 dark:text-slate-400">
              Click canvas to spawn a builder &amp; weld sparks
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
