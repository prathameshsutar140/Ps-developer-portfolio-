import { ArrowLeft } from 'lucide-react';

interface NotFoundViewProps {
  onGoHome: () => void;
}

export function NotFoundView({ onGoHome }: NotFoundViewProps) {
  return (
    <main className="min-h-[75vh] flex items-center justify-center px-4 py-20 bg-slate-50 dark:bg-[#06070A]">
      <div className="max-w-md w-full text-center space-y-5">
        <p className="font-mono text-sm text-blue-600 dark:text-blue-400">404 · Route Not Found</p>
        <h1 className="font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
          Page out of orbit.
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          The portfolio path you requested does not exist. Return to the main showcase to explore
          verified projects and live GitHub repositories.
        </p>
        <button
          type="button"
          onClick={onGoHome}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-500 transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Portfolio</span>
        </button>
      </div>
    </main>
  );
}
