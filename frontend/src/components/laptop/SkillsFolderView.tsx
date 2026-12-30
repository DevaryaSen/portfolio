import { useMemo } from 'react';
import { Code2 } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import {
  EditorialEmptyState,
  EditorialErrorState,
  EditorialSkeleton,
} from '../ui/ApiStateViews';

/**
 * Strictly schema-driven skills index:
 * Because `app/schemas.py` does not define a separate `Skill` collection,
 * skills/technologies are derived exclusively from real `ProjectOut.tags`
 * returned by `GET /projects` (no phantom/hardcoded stack entries).
 */
export function SkillsFolderView({
  onSelectTag,
}: {
  onSelectTag?: (tag: string) => void;
}) {
  const { projects } = usePortfolio();

  const tagEntries = useMemo(() => {
    const map = new Map<string, string[]>();
    projects.data.forEach((proj) => {
      proj.tags.forEach((raw) => {
        const tag = raw.trim();
        if (!tag) return;
        const list = map.get(tag) ?? [];
        list.push(proj.title);
        map.set(tag, list);
      });
    });
    return Array.from(map.entries())
      .map(([tag, projectTitles]) => ({ tag, count: projectTitles.length, projectTitles }))
      .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
  }, [projects.data]);

  if (projects.loading && !projects.hasLoaded) {
    return <EditorialSkeleton rows={2} />;
  }

  if (projects.error) {
    return <EditorialErrorState message={projects.error} onRetry={projects.retry} />;
  }

  if (tagEntries.length === 0) {
    return (
      <EditorialEmptyState
        title="No stack tags published yet"
        message="There is no standalone /skills endpoint in the backend schema—this index automatically aggregates tags from visible /projects entries."
      />
    );
  }

  return (
    <div className="space-y-5">
      <p className="font-mono text-[11.5px] m-0 opacity-70" style={{ color: 'var(--ink-secondary)' }}>
        Aggregated live from <code className="opacity-90">ProjectOut.tags</code> ({tagEntries.length}{' '}
        unique across {projects.data.length} projects)
      </p>

      <div className="flex flex-wrap gap-2.5">
        {tagEntries.map(({ tag, count, projectTitles }) => (
          <button
            key={tag}
            type="button"
            onClick={() => onSelectTag?.(tag)}
            title={`Used in: ${projectTitles.join(', ')}`}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border text-[13px] font-mono cursor-pointer transition-all hover:-translate-y-0.5"
            style={{
              backgroundColor: 'var(--surface-card)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--ink-primary)',
            }}
          >
            <Code2 className="w-3.5 h-3.5 opacity-65" />
            <span>{tag}</span>
            <span
              className="text-[10.5px] px-1.5 py-0.5 rounded opacity-70"
              style={{ backgroundColor: 'var(--border-subtle)' }}
            >
              {count}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
