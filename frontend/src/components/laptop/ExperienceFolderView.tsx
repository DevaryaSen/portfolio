import { Briefcase } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { formatDateRange } from '../../utils/dates';
import {
  EditorialEmptyState,
  EditorialErrorState,
  EditorialSkeleton,
} from '../ui/ApiStateViews';

export function ExperienceFolderView() {
  const { experience } = usePortfolio();

  if (experience.loading && !experience.hasLoaded) {
    return <EditorialSkeleton rows={3} />;
  }

  if (experience.error) {
    return <EditorialErrorState message={experience.error} onRetry={experience.retry} />;
  }

  if (experience.data.length === 0) {
    return (
      <EditorialEmptyState
        title="No work experience entries yet"
        message="Roles published through the backend API (/experience) will render here in a clean chronological timeline."
      />
    );
  }

  return (
    <div className="relative pl-6 sm:pl-8 space-y-6">
      {/* Vertical timeline rule */}
      <div
        className="absolute left-[9px] sm:left-[11px] top-2 bottom-2 w-[1.5px]"
        style={{ backgroundColor: 'var(--border-strong)' }}
        aria-hidden="true"
      />

      {experience.data.map((item) => (
        <article
          key={item.id}
          className="relative p-5 rounded-xl border"
          style={{
            backgroundColor: 'var(--surface-card)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          {/* Timeline node */}
          <span
            className="absolute -left-[22px] sm:-left-[28px] top-6 w-3 h-3 rounded-full border-2"
            style={{
              backgroundColor: item.end_date ? 'var(--surface-paper)' : 'var(--accent-primary)',
              borderColor: 'var(--accent-primary)',
            }}
            aria-hidden="true"
          />

          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
            <h3 className="font-serif text-[20px] font-medium m-0">{item.role}</h3>
            <span className="font-mono text-[11.5px]" style={{ color: 'var(--ink-muted)' }}>
              {formatDateRange(item.start_date, item.end_date)}
            </span>
          </div>

          <div
            className="inline-flex items-center gap-1.5 text-[13.5px] font-medium mb-3"
            style={{ color: 'var(--accent-primary)' }}
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span>{item.company}</span>
          </div>

          <p
            className="text-[13.5px] leading-[1.7] whitespace-pre-line m-0"
            style={{ color: 'var(--ink-secondary)' }}
          >
            {item.description}
          </p>
        </article>
      ))}
    </div>
  );
}
