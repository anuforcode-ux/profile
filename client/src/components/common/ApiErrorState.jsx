import { AlertTriangle, RefreshCw } from 'lucide-react';

export function ApiErrorState({ title = 'Unable to reach backend API', message, onRetry }) {
  return (
    <div
      role="alert"
      className="glass-panel flex flex-col items-start justify-between gap-4 rounded-2xl border-rose-500/25 bg-rose-500/5 p-6 sm:flex-row sm:items-center"
    >
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-rose-500/30 bg-rose-500/15 text-rose-300">
          <AlertTriangle className="h-5 w-5" />
        </span>
        <div>
          <h3 className="font-display text-base font-semibold text-textPrimary">{title}</h3>
          <p className="mt-1 text-xs leading-relaxed text-textMuted sm:text-sm">
            {message || 'Check that the Express backend is running and connected to MongoDB.'}
          </p>
        </div>
      </div>

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-textPrimary transition-colors hover:border-[#38BDF8]/60 hover:bg-white/10"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Retry
        </button>
      )}
    </div>
  );
}
