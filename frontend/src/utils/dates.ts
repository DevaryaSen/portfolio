export function formatShortDate(isoDate: string): string {
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return isoDate;
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

export function formatFullDate(isoDate: string): string {
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return isoDate;
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatYear(isoDate: string): string {
  const match = isoDate.match(/^(\d{4})/);
  return match ? match[1] : isoDate;
}

export function formatDateRange(startDate: string, endDate: string | null): string {
  const start = formatShortDate(startDate);
  const end = endDate ? formatShortDate(endDate) : 'Present';
  return `${start} — ${end}`;
}
