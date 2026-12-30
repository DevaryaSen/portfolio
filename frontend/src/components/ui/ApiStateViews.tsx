import { AlertCircle, Inbox, RefreshCw } from 'lucide-react';

export function EditorialSkeleton({ rows = 3 }: { rows?: number }) {
  return (
    <div className="space-y-4" aria-busy="true" aria-label="Loading content">
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={i}
          className="p-5 rounded-xl border"
          style={{
            borderColor: 'var(--border-subtle)',
            backgroundColor: 'var(--surface-card)',
          }}
        >
          <div className="flex items-center justify-between gap-4 mb-3">
            <div className="h-5 w-2/5 rounded skeleton-shimmer" />
            <div className="h-4 w-20 rounded skeleton-shimmer" />
          </div>
          <div className="space-y-2">
            <div className="h-3.5 w-full rounded skeleton-shimmer" />
            <div className="h-3.5 w-4/5 rounded skeleton-shimmer" />
          </div>
          <div className="flex gap-2 mt-4">
            <div className="h-5 w-16 rounded-full skeleton-shimmer" />
            <div className="h-5 w-20 rounded-full skeleton-shimmer" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function EditorialEmptyState({
  title,
  message,
}: {
  title: string;
  message: string;
}) {
  return (
    <div
      className="py-12 px-6 text-center rounded-xl border border-dashed"
      style={{
        borderColor: 'var(--border-strong)',
        backgroundColor: 'var(--surface-card)',
      }}
    >
      <Inbox className="w-8 h-8 mx-auto mb-3 opacity-50" strokeWidth={1.5} />
      <h3 className="font-serif text-xl font-medium m-0 mb-1.5">{title}</h3>
      <p className="text-[13.5px] m-0 max-w-md mx-auto leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
        {message}
      </p>
    </div>
  );
}

export function EditorialErrorState({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) {
  return (
    <div
      className="py-10 px-6 text-center rounded-xl border"
      style={{
        borderColor: 'rgba(196, 86, 62, 0.42)',
        backgroundColor: 'var(--surface-card)',
      }}
      role="alert"
    >
      <AlertCircle className="w-8 h-8 mx-auto mb-3 text-[#C4563E]" strokeWidth={1.6} />
      <h3 className="font-serif text-xl font-medium m-0 mb-1.5">Could not load this archive</h3>
      <p className="text-[13.5px] m-0 mb-5 max-w-md mx-auto leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
        {message}
      </p>
      <button
        type="button"
        onClick={onRetry}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-medium border cursor-pointer transition-transform active:scale-95"
        style={{
          backgroundColor: 'var(--surface-elevated)',
          color: 'var(--ink-primary)',
          borderColor: 'var(--border-strong)',
        }}
      >
        <RefreshCw className="w-3.5 h-3.5" />
        <span>Retry</span>
      </button>
    </div>
  );
}
