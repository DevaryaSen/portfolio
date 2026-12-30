import { BadgeCheck, Calendar, ExternalLink } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { formatShortDate } from '../../utils/dates';
import {
  EditorialEmptyState,
  EditorialErrorState,
  EditorialSkeleton,
} from '../ui/ApiStateViews';

export function CertsFolderView() {
  const { certifications } = usePortfolio();

  if (certifications.loading && !certifications.hasLoaded) {
    return <EditorialSkeleton rows={3} />;
  }

  if (certifications.error) {
    return <EditorialErrorState message={certifications.error} onRetry={certifications.retry} />;
  }

  if (certifications.data.length === 0) {
    return (
      <EditorialEmptyState
        title="No certifications listed yet"
        message="Certifications published through the backend API (/certs) will appear here with issuer details and verification links."
      />
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {certifications.data.map((cert) => (
        <article
          key={cert.id}
          className="rounded-xl border overflow-hidden flex flex-col justify-between"
          style={{
            backgroundColor: 'var(--surface-card)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          {cert.image_url && (
            <div className="aspect-[16/9] w-full overflow-hidden border-b" style={{ borderColor: 'var(--border-subtle)' }}>
              <img
                src={cert.image_url}
                alt={`${cert.title} certificate`}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          )}

          <div className="p-5 flex-1 flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-start justify-between gap-2 mb-1.5">
                <h3 className="font-serif text-[19px] font-medium m-0 leading-snug">
                  {cert.title}
                </h3>
                <BadgeCheck className="w-4 h-4 shrink-0 mt-1" style={{ color: 'var(--accent-gold)' }} />
              </div>
              <p className="text-[13.5px] m-0 font-medium" style={{ color: 'var(--ink-secondary)' }}>
                {cert.issuer}
              </p>
            </div>

            <div
              className="flex items-center justify-between gap-3 pt-3 border-t text-[12px] font-mono"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <span className="inline-flex items-center gap-1.5 opacity-75">
                <Calendar className="w-3.5 h-3.5" />
                {formatShortDate(cert.issued_on)}
              </span>

              {cert.verify_url && (
                <a
                  href={cert.verify_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 no-underline hover:underline"
                  style={{ color: 'var(--accent-primary)' }}
                >
                  Verify
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
