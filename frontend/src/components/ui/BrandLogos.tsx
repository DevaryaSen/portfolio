import type { SkillLogoKey } from '../../data/aboutData';

/**
 * Crisp inline brand SVG marks tuned for balanced contrast in both Day and Night modes.
 */
export function SkillLogo({ name, className = 'w-4 h-4' }: { name: SkillLogoKey; className?: string }) {
  switch (name) {
    case 'python':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M11.9 2c-2.6 0-4.4 1.1-4.4 2.9V7h4.6v.8H5.6C3.5 7.8 2 9.4 2 12s1.2 4.1 3.2 4.1h1.7v-2.2c0-1.9 1.5-3.4 3.5-3.4h4.2c1.4 0 2.5-1.1 2.5-2.5V4.9C17.1 3.1 15 2 11.9 2Zm-1.8 2a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8Z"
            fill="#3776AB"
          />
          <path
            d="M12.1 22c2.6 0 4.4-1.1 4.4-2.9V17h-4.6v-.8h6.5c2.1 0 3.6-1.6 3.6-4.2s-1.2-4.1-3.2-4.1h-1.7v2.2c0 1.9-1.5 3.4-3.5 3.4H9.4c-1.4 0-2.5 1.1-2.5 2.5v3.1C6.9 20.9 9 22 12.1 22Zm1.8-2a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8Z"
            fill="#FFD43B"
          />
        </svg>
      );

    case 'fastapi':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#009688" />
          <path d="M12.9 5.5 7.8 13h3.9l-.6 5.5 5.1-7.5h-3.9l.6-5.5Z" fill="#FFF" />
        </svg>
      );

    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#F7DF1E" />
          <path
            d="M13.2 17.5c.4.7.9 1.2 1.8 1.2.8 0 1.3-.4 1.3-1 0-.7-.5-1-1.5-1.4l-.5-.2c-1.5-.6-2.5-1.4-2.5-3 0-1.5 1.1-2.6 2.9-2.6 1.3 0 2.2.4 2.8 1.6l-1.5 1c-.3-.6-.7-.8-1.3-.8s-1 .4-1 .8c0 .6.4.8 1.3 1.2l.5.2c1.8.7 2.8 1.5 2.8 3.2 0 1.8-1.4 2.8-3.3 2.8-1.8 0-3-.9-3.6-2l1.8-1Zm-6.6.2c.3.5.6.9 1.2.9.6 0 1-.2 1-1.2v-6.7h1.9v6.8c0 2-1.2 2.9-2.9 2.9-1.5 0-2.4-.8-2.9-1.8l1.7-.9Z"
            fill="#1D1D1B"
          />
        </svg>
      );

    case 'sql':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7.5" ry="3" />
          <path d="M4.5 6v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6" />
          <path d="M4.5 12v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-6" />
        </svg>
      );

    case 'graphql':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <polygon points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5" stroke="#E10098" strokeWidth="1.5" />
          <polygon points="12,3 20,16.5 4,16.5" stroke="#E10098" strokeWidth="1.2" />
          {[
            [12, 3],
            [20, 7.5],
            [20, 16.5],
            [12, 21],
            [4, 16.5],
            [4, 7.5],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="1.8" fill="#E10098" />
          ))}
        </svg>
      );

    case 'postgresql':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M17.2 7.8c-.4-2.8-2.6-4.8-5.4-4.8-2.9 0-5.2 2.2-5.4 5-.2 2.6.9 5.5 2.7 6.8l.3 5.2c.1.7.7 1.2 1.4 1.1.7-.1 1.2-.7 1.2-1.4v-3.5c.8.1 1.6 0 2.3-.3l1.1 2.4c.3.7 1.2.9 1.8.4.5-.4.7-1.2.4-1.8l-.8-1.8c1.9-1.4 2.8-4.5 2.4-7.3Z"
            stroke="#336791"
            strokeWidth="1.8"
            strokeLinejoin="round"
            fill="rgba(51,103,145,0.16)"
          />
          <circle cx="10.2" cy="8.5" r="1" fill="#336791" />
        </svg>
      );

    case 'redis':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12 14.5 3 10.5l9-4 9 4-9 4Z" fill="#DC382D" />
          <path d="m3 13.5 9 4 9-4" fill="none" stroke="#DC382D" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="m3 16.8 9 4 9-4" fill="none" stroke="#A41E11" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <polygon points="12,8.2 13.4,9.8 11.4,10.2" fill="#FFF" />
        </svg>
      );

    case 'sqlalchemy':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M4 17 8.5 7h2.4l4.5 10h-2.2l-.9-2.2H7.1L6.2 17H4Zm4-4h3.5L9.7 8.8 8 13Z" fill="#D71F00" />
          <path d="M14.5 15.5c1.8 0 3.5-1.2 4.5-3.5l1.5.7c-1.3 2.9-3.4 4.5-6 4.5v-1.7Z" fill="#8C8C8C" />
        </svg>
      );

    case 'celery':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="4" fill="#37814A" />
          <path
            d="M15.8 9.4A4.4 4.4 0 1 0 15.8 15"
            fill="none"
            stroke="#FFF"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          <circle cx="16.5" cy="7.2" r="1.3" fill="#B6E388" />
        </svg>
      );

    case 'qdrant':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <polygon points="12,2.5 20.5,7.3 20.5,16.7 12,21.5 3.5,16.7 3.5,7.3" fill="#DC244C" />
          <polygon points="12,6.8 16.5,9.4 16.5,14.6 12,17.2 7.5,14.6 7.5,9.4" fill="#FFF" opacity="0.92" />
          <line x1="12" y1="12" x2="18.5" y2="18.5" stroke="#DC244C" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );

    case 'langchain':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#1C8C6E" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M9.5 14.5 6.8 17.2a3 3 0 0 1-4.2-4.2l3-3a3 3 0 0 1 4.2 0" />
          <path d="M14.5 9.5l2.7-2.7a3 3 0 0 1 4.2 4.2l-3 3a3 3 0 0 1-4.2 0" />
          <line x1="9" y1="12" x2="15" y2="12" />
        </svg>
      );

    case 'rag':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="2.2" fill="currentColor" />
          <circle cx="5" cy="6.5" r="2" />
          <circle cx="19" cy="6.5" r="2" />
          <circle cx="5" cy="17.5" r="2" />
          <circle cx="19" cy="17.5" r="2" />
          <path d="m6.7 7.8 3.6 2.8M17.3 7.8l-3.6 2.8M6.7 16.2l3.6-2.8M17.3 16.2l-3.6-2.8" />
        </svg>
      );

    case 'react':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#61DAFB" strokeWidth="1.5" aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      );

    case 'aws':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M4.5 16.8c2.6 2 6.3 2.9 9.7 2.4 2.2-.3 4.2-1.1 5.6-2.3"
            fill="none"
            stroke="#FF9900"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path d="M18.3 15.8h2.2l-.6 2.2" fill="none" stroke="#FF9900" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <text x="12" y="12.5" textAnchor="middle" fill="currentColor" fontSize="7.4" fontWeight="700" fontFamily="DM Sans, sans-serif" letterSpacing="-0.2">
            aws
          </text>
        </svg>
      );

    case 'docker':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M4.5 10h2.6v2.6H4.5zM7.6 10h2.6v2.6H7.6zM10.7 10h2.6v2.6h-2.6zM7.6 6.9h2.6v2.6H7.6zM10.7 6.9h2.6v2.6h-2.6zM13.8 10h2.6v2.6h-2.6z" fill="#2496ED" />
          <path
            d="M2.5 13.5h15.2c1.1 0 2.1-.6 2.7-1.4.4.9.2 2-.6 2.6-.9 2.9-3.9 4.8-8.3 4.8-5.2 0-9-2.2-9-6Z"
            fill="#2496ED"
          />
        </svg>
      );

    case 'git':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="4.5" y="4.5" width="15" height="15" rx="2.5" transform="rotate(45 12 12)" fill="#F05032" />
          <path d="M9 9.5v5.5M12 7.2l2.8 2.8v4.2" fill="none" stroke="#FFF" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="9" cy="9.5" r="1.4" fill="#FFF" />
          <circle cx="9" cy="15" r="1.4" fill="#FFF" />
          <circle cx="14.8" cy="14.2" r="1.4" fill="#FFF" />
        </svg>
      );
  }
}

export function ContactLogo({
  id,
  className = 'w-5 h-5',
}: {
  id: 'instagram' | 'linkedin' | 'gmail' | 'whatsapp';
  className?: string;
}) {
  switch (id) {
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
        </svg>
      );

    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3.2" fill="#0A66C2" />
          <path
            d="M8.1 10.2V17H5.9v-6.8h2.2ZM7 6.8a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6Zm3.8 3.4H13v1h.1c.3-.6 1.1-1.2 2.2-1.2 2.3 0 2.8 1.5 2.8 3.5V17h-2.2v-3.1c0-.8 0-1.8-1.1-1.8s-1.3.9-1.3 1.7V17h-2.2v-6.8h-.5Z"
            fill="#FFF"
          />
        </svg>
      );

    case 'gmail':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M3.5 7.5 12 13.8l8.5-6.3v9.2a1.8 1.8 0 0 1-1.8 1.8H5.3a1.8 1.8 0 0 1-1.8-1.8V7.5Z" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <path d="M3.5 7.2A1.7 1.7 0 0 1 5.2 5.5h13.6a1.7 1.7 0 0 1 1.7 1.7L12 13.4 3.5 7.2Z" fill="#EA4335" />
          <path d="M3.5 7.5v9.2a1.8 1.8 0 0 0 1.8 1.8H7V10.1L3.5 7.5Z" fill="#4285F4" />
          <path d="M20.5 7.5v9.2a1.8 1.8 0 0 1-1.8 1.8H17v-8.4l3.5-2.6Z" fill="#34A853" />
        </svg>
      );

    case 'whatsapp':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            d="M12 2.8a9 9 0 0 0-7.7 13.6L3 21.2l4.9-1.3A9 9 0 1 0 12 2.8Z"
            fill="#25D366"
          />
          <path
            d="M9.4 7.7c-.2-.4-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.4-.2.3-.9.9-.9 2.1 0 1.3.9 2.5 1.1 2.7.1.2 1.8 2.8 4.4 3.8 2.2.9 2.6.7 3.1.6.5 0 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2-.1-.1-.2-.2-.5-.3s-1.5-.7-1.7-.8c-.2-.1-.4-.1-.6.1-.2.2-.6.8-.8 1-.1.2-.3.2-.6.1-.3-.1-1.1-.4-2.2-1.3-.8-.7-1.3-1.6-1.5-1.9-.1-.3 0-.4.1-.6.1-.1.3-.3.4-.5.1-.2.2-.3.3-.5.1-.2 0-.3 0-.5l-.9-1.9Z"
            fill="#FFF"
          />
        </svg>
      );
  }
}
