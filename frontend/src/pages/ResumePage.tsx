import { motion } from 'framer-motion';
import { Download, ExternalLink, Mail, Printer } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { formatDateRange, formatShortDate } from '../utils/dates';
import { BackToDeskButton } from '../components/ui/BackToDeskButton';
import { EditorialSkeleton } from '../components/ui/ApiStateViews';

/**
 * Strictly API-driven Resume page.
 * Zero hardcoded name/one-liner/email/social/PDF fallbacks.
 * Renders `hero` & `about` solely from `GET /portfolio` and dynamic resume sections
 * directly from live `GET /experience`, `GET /projects`, `GET /certs`, `GET /achievements`.
 */
export function ResumePage() {
  const { portfolio, projects, certifications, experience, achievements } = usePortfolio();

  const hero = portfolio.data.hero;
  const about = portfolio.data.about;
  const resumePdfUrl = about?.resume_url ?? null;

  const isLoading =
    (experience.loading && !experience.hasLoaded) ||
    (projects.loading && !projects.hasLoaded) ||
    (certifications.loading && !certifications.hasLoaded) ||
    (achievements.loading && !achievements.hasLoaded);

  const handlePrint = () => window.print();

  return (
    <div
      className="min-h-screen theme-transition pb-16"
      style={{
        backgroundColor: 'var(--wall-mid)',
        color: 'var(--ink-primary)',
      }}
    >
      <BackToDeskButton />

      <motion.main
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-4xl mx-auto px-5 sm:px-8 pt-10 sm:pt-12 space-y-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 no-print">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] opacity-60 m-0">
              Resume
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-normal m-0">
              {hero?.name ?? 'Resume'}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-medium border cursor-pointer transition hover:-translate-y-0.5"
              style={{
                backgroundColor: 'var(--surface-card)',
                color: 'var(--ink-primary)',
                borderColor: 'var(--border-strong)',
              }}
            >
              <Printer className="w-4 h-4" />
              <span>Print</span>
            </button>

            {resumePdfUrl ? (
              <a
                href={resumePdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                download
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-medium no-underline border transition hover:-translate-y-0.5"
                style={{
                  backgroundColor: 'var(--ink-primary)',
                  color: 'var(--wall-mid)',
                  borderColor: 'var(--ink-primary)',
                }}
              >
                <Download className="w-4 h-4" />
                <span>Download PDF</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-medium cursor-pointer border transition hover:-translate-y-0.5"
                style={{
                  backgroundColor: 'var(--ink-primary)',
                  color: 'var(--wall-mid)',
                  borderColor: 'var(--ink-primary)',
                }}
              >
                <Download className="w-4 h-4" />
                <span>Download PDF</span>
              </button>
            )}
          </div>
        </div>

        <article
          className="resume-sheet rounded-2xl border p-8 sm:p-12 shadow-xl space-y-10"
          style={{
            backgroundColor: 'var(--surface-elevated)',
            borderColor: 'var(--border-strong)',
            color: 'var(--ink-primary)',
          }}
        >
          {/* Sheet Header — strictly from GET /portfolio when present */}
          {(hero?.name || hero?.one_liner || about?.email || (about?.social_links?.length ?? 0) > 0) && (
            <header
              className="pb-6 border-b flex flex-col sm:flex-row sm:items-end justify-between gap-4"
              style={{ borderColor: 'var(--border-strong)' }}
            >
              <div>
                {hero?.name && (
                  <h2 className="font-serif text-4xl font-normal tracking-[-0.02em] m-0 mb-1.5">
                    {hero.name}
                  </h2>
                )}
                {hero?.one_liner && (
                  <p className="text-[14.5px] m-0" style={{ color: 'var(--ink-secondary)' }}>
                    {hero.one_liner}
                  </p>
                )}
              </div>

              <div
                className="flex flex-wrap sm:flex-col items-start sm:items-end gap-1.5 text-[12px] font-mono"
                style={{ color: 'var(--ink-secondary)' }}
              >
                {about?.email && (
                  <a
                    href={`mailto:${about.email}`}
                    className="inline-flex items-center gap-1.5 no-underline hover:underline text-inherit"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    {about.email}
                  </a>
                )}
                {about?.social_links && about.social_links.length > 0 && (
                  <div className="flex flex-wrap gap-3">
                    {about.social_links.map((link) => (
                      <a
                        key={`${link.label}-${link.url}`}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 no-underline hover:underline"
                        style={{ color: 'var(--accent-primary)' }}
                      >
                        {link.label}
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </header>
          )}

          {isLoading ? (
            <EditorialSkeleton rows={4} />
          ) : (
            <>
              {/* Experience (`GET /experience`) */}
              <section className="space-y-4">
                <h3
                  className="font-mono text-[11px] uppercase tracking-[0.22em] pb-2 border-b m-0"
                  style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-muted)' }}
                >
                  Experience
                </h3>
                {experience.error ? (
                  <p className="text-[13px] m-0" style={{ color: 'var(--ink-muted)' }}>
                    Could not load experience ({experience.error}).{' '}
                    <button
                      type="button"
                      onClick={experience.retry}
                      className="underline bg-transparent border-0 p-0 text-inherit cursor-pointer"
                    >
                      Retry
                    </button>
                  </p>
                ) : experience.data.length === 0 ? (
                  <p className="text-[13.5px] italic m-0" style={{ color: 'var(--ink-muted)' }}>
                    No experience entries yet.
                  </p>
                ) : (
                  <div className="space-y-5">
                    {experience.data.map((role) => (
                      <div key={role.id}>
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="font-serif text-lg font-medium m-0">
                            {role.role}{' '}
                            <span className="font-normal opacity-75">· {role.company}</span>
                          </h4>
                          <span className="font-mono text-[11.5px]" style={{ color: 'var(--ink-muted)' }}>
                            {formatDateRange(role.start_date, role.end_date)}
                          </span>
                        </div>
                        <p
                          className="text-[13.5px] leading-relaxed whitespace-pre-line mt-1.5 mb-0"
                          style={{ color: 'var(--ink-secondary)' }}
                        >
                          {role.description}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {/* Projects (`GET /projects`) */}
              <section className="space-y-4">
                <h3
                  className="font-mono text-[11px] uppercase tracking-[0.22em] pb-2 border-b m-0"
                  style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-muted)' }}
                >
                  Projects
                </h3>
                {projects.error ? (
                  <p className="text-[13px] m-0" style={{ color: 'var(--ink-muted)' }}>
                    Could not load projects ({projects.error}).{' '}
                    <button
                      type="button"
                      onClick={projects.retry}
                      className="underline bg-transparent border-0 p-0 text-inherit cursor-pointer"
                    >
                      Retry
                    </button>
                  </p>
                ) : projects.data.length === 0 ? (
                  <p className="text-[13.5px] italic m-0" style={{ color: 'var(--ink-muted)' }}>
                    No projects yet.
                  </p>
                ) : (
                  <div className="space-y-4">
                    {projects.data.map((project) => (
                      <div key={project.id}>
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="font-serif text-lg font-medium m-0">{project.title}</h4>
                          <div className="flex gap-3 font-mono text-[11px]">
                            <a
                              href={project.github_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="no-underline hover:underline"
                              style={{ color: 'var(--accent-primary)' }}
                            >
                              GitHub ↗
                            </a>
                            {project.live_url && (
                              <a
                                href={project.live_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="no-underline hover:underline"
                                style={{ color: 'var(--accent-secondary)' }}
                              >
                                Live ↗
                              </a>
                            )}
                          </div>
                        </div>
                        <p
                          className="text-[13.5px] leading-relaxed mt-1 mb-1.5"
                          style={{ color: 'var(--ink-secondary)' }}
                        >
                          {project.description}
                        </p>
                        {project.tags.length > 0 && (
                          <div className="font-mono text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                            {project.tags.join(' · ')}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {/* Certifications & Achievements */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <section className="space-y-3">
                  <h3
                    className="font-mono text-[11px] uppercase tracking-[0.22em] pb-2 border-b m-0"
                    style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-muted)' }}
                  >
                    Certifications
                  </h3>
                  {certifications.error ? (
                    <p className="text-[13px] m-0" style={{ color: 'var(--ink-muted)' }}>
                      Could not load certifications ({certifications.error}).{' '}
                      <button
                        type="button"
                        onClick={certifications.retry}
                        className="underline bg-transparent border-0 p-0 text-inherit cursor-pointer"
                      >
                        Retry
                      </button>
                    </p>
                  ) : certifications.data.length === 0 ? (
                    <p className="text-[13px] italic m-0" style={{ color: 'var(--ink-muted)' }}>
                      No certifications yet.
                    </p>
                  ) : (
                    <ul className="space-y-2.5 list-none p-0 m-0">
                      {certifications.data.map((cert) => (
                        <li key={cert.id} className="text-[13.5px]">
                          <div className="font-medium">{cert.title}</div>
                          <div className="font-mono text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                            {cert.issuer} · {formatShortDate(cert.issued_on)}
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>

                <section className="space-y-3">
                  <h3
                    className="font-mono text-[11px] uppercase tracking-[0.22em] pb-2 border-b m-0"
                    style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-muted)' }}
                  >
                    Achievements
                  </h3>
                  {achievements.error ? (
                    <p className="text-[13px] m-0" style={{ color: 'var(--ink-muted)' }}>
                      Could not load achievements ({achievements.error}).{' '}
                      <button
                        type="button"
                        onClick={achievements.retry}
                        className="underline bg-transparent border-0 p-0 text-inherit cursor-pointer"
                      >
                        Retry
                      </button>
                    </p>
                  ) : achievements.data.length === 0 ? (
                    <p className="text-[13px] italic m-0" style={{ color: 'var(--ink-muted)' }}>
                      No achievements yet.
                    </p>
                  ) : (
                    <ul className="space-y-2.5 list-none p-0 m-0">
                      {achievements.data.map((item) => (
                        <li key={item.id} className="text-[13.5px]">
                          <div className="font-medium">{item.title}</div>
                          <div className="font-mono text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                            {formatShortDate(item.achieved_on)}
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              </div>
            </>
          )}
        </article>
      </motion.main>
    </div>
  );
}
