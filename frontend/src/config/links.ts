/**
 * Dedicated hardcoded external links (NOT stored in or fetched from the backend API).
 * Replace placeholders via Vite env vars or directly below.
 */
const letterboxdUsername = (import.meta.env.VITE_LETTERBOXD_USERNAME as string | undefined)?.trim();
const mediumUsername = (import.meta.env.VITE_MEDIUM_USERNAME as string | undefined)?.trim();

export const EXTERNAL_LINKS = {
  letterboxdUsername: letterboxdUsername || '',
  letterboxd: letterboxdUsername
    ? `https://letterboxd.com/${encodeURIComponent(letterboxdUsername)}`
    : 'https://letterboxd.com',
  mediumUsername: mediumUsername || '',
  medium: mediumUsername
    ? `https://medium.com/@${encodeURIComponent(mediumUsername.replace(/^@/, ''))}`
    : 'https://medium.com',
} as const;
