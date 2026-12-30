import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Github, PlayCircle, X } from 'lucide-react';
import type { ProjectOut } from '../../api/types';
import { usePortfolio } from '../../context/PortfolioContext';
import {
  EditorialEmptyState,
  EditorialErrorState,
  EditorialSkeleton,
} from '../ui/ApiStateViews';

export function ProjectsFolderView({ initialTag = null }: { initialTag?: string | null }) {
  const { projects } = usePortfolio();
  const [activeTag, setActiveTag] = useState<string | null>(initialTag);
  const [selected, setSelected] = useState<ProjectOut | null>(null);

  const allTags = useMemo(() => {
    const set = new Set<string>();
    projects.data.forEach((p) => p.tags.forEach((t) => set.add(t)));
    return Array.from(set).sort();
  }, [projects.data]);

  const filtered = useMemo(() => {
    if (!activeTag) return projects.data;
    return projects.data.filter((p) => p.tags.includes(activeTag));
  }, [projects.data, activeTag]);

  if (projects.loading && !projects.hasLoaded) {
    return <EditorialSkeleton rows={3} />;
  }

  if (projects.error) {
    return <EditorialErrorState message={projects.error} onRetry={projects.retry} />;
  }

  if (projects.data.length === 0) {
    return (
      <EditorialEmptyState
        title="No projects published yet"
        message="Projects added through the backend API (/projects) with is_visible enabled will appear neatly inside this folder."
      />
    );
  }

  return (
    <div className="space-y-5">
      {/* Tag Filter Strip */}
      {allTags.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setActiveTag(null)}
            className="px-2.5 py-1 rounded-full font-mono text-[11px] border cursor-pointer transition-colors"
            style={{
              backgroundColor: !activeTag ? 'var(--accent-primary)' : 'transparent',
              color: !activeTag ? '#FFFDF8' : 'var(--ink-secondary)',
              borderColor: !activeTag ? 'var(--accent-primary)' : 'var(--border-subtle)',
            }}
          >
            All ({projects.data.length})
          </button>
          {allTags.map((tag) => {
            const active = activeTag === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => setActiveTag(active ? null : tag)}
                className="px-2.5 py-1 rounded-full font-mono text-[11px] border cursor-pointer transition-colors"
                style={{
                  backgroundColor: active ? 'var(--accent-primary)' : 'transparent',
                  color: active ? '#FFFDF8' : 'var(--ink-secondary)',
                  borderColor: active ? 'var(--accent-primary)' : 'var(--border-subtle)',
                }}
              >
                {tag}
              </button>
            );
          })}
        </div>
      )}

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((project) => (
          <motion.article
            key={project.id}
            whileHover={{ y: -2 }}
            transition={{ duration: 0.2 }}
            className="p-5 rounded-xl border flex flex-col justify-between gap-4 cursor-pointer"
            style={{
              backgroundColor: 'var(--surface-card)',
              borderColor: 'var(--border-subtle)',
            }}
            onClick={() => setSelected(project)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelected(project);
              }
            }}
          >
            <div>
              <h3 className="font-serif text-[20px] font-medium m-0 mb-2 leading-snug">
                {project.title}
              </h3>
              <p
                className="text-[13.5px] leading-relaxed m-0 line-clamp-3"
                style={{ color: 'var(--ink-secondary)' }}
              >
                {project.description}
              </p>
            </div>

            <div className="space-y-3">
              {project.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 5).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded font-mono text-[10.5px] border"
                      style={{
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--ink-secondary)',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <div
                className="flex flex-wrap items-center gap-3 pt-2 border-t text-[12px] font-mono"
                style={{ borderColor: 'var(--border-subtle)' }}
                onClick={(e) => e.stopPropagation()}
              >
                <a
                  href={project.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 no-underline hover:underline"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  <Github className="w-3.5 h-3.5" />
                  Code
                </a>
                {project.live_url && (
                  <a
                    href={project.live_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 no-underline hover:underline"
                    style={{ color: 'var(--accent-primary)' }}
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Live
                  </a>
                )}
                {project.demo_video_url && (
                  <a
                    href={project.demo_video_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 no-underline hover:underline"
                    style={{ color: 'var(--accent-secondary)' }}
                  >
                    <PlayCircle className="w-3.5 h-3.5" />
                    Demo
                  </a>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-xl rounded-2xl border p-6 sm:p-8 shadow-2xl max-h-[85vh] overflow-y-auto"
              style={{
                backgroundColor: 'var(--surface-elevated)',
                borderColor: 'var(--border-strong)',
                color: 'var(--ink-primary)',
              }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={selected.title}
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <h2 className="font-serif text-2xl sm:text-3xl font-normal m-0 leading-tight">
                  {selected.title}
                </h2>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="p-1.5 rounded-full hover:bg-black/10 border-0 bg-transparent text-inherit cursor-pointer"
                  aria-label="Close project details"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p
                className="text-[14.5px] leading-[1.75] whitespace-pre-line m-0 mb-6"
                style={{ color: 'var(--ink-secondary)' }}
              >
                {selected.description}
              </p>

              {selected.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {selected.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-full font-mono text-[11px] border"
                      style={{
                        borderColor: 'var(--border-strong)',
                        color: 'var(--ink-secondary)',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap gap-3 pt-4 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
                <a
                  href={selected.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-medium no-underline border"
                  style={{
                    backgroundColor: 'var(--ink-primary)',
                    color: 'var(--surface-elevated)',
                    borderColor: 'var(--ink-primary)',
                  }}
                >
                  <Github className="w-4 h-4" />
                  View Source
                </a>
                {selected.live_url && (
                  <a
                    href={selected.live_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-medium no-underline border"
                    style={{
                      borderColor: 'var(--accent-primary)',
                      color: 'var(--accent-primary)',
                    }}
                  >
                    <ExternalLink className="w-4 h-4" />
                    Visit Live Site
                  </a>
                )}
                {selected.demo_video_url && (
                  <a
                    href={selected.demo_video_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-medium no-underline border"
                    style={{
                      borderColor: 'var(--accent-secondary)',
                      color: 'var(--accent-secondary)',
                    }}
                  >
                    <PlayCircle className="w-4 h-4" />
                    Watch Demo
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
