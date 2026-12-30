import { apiGet } from './client';
import type { ExperienceOut } from './types';

export async function fetchExperience(signal?: AbortSignal): Promise<ExperienceOut[]> {
  const data = await apiGet<ExperienceOut[]>('/experience', { signal });
  return data
    .filter((item) => item.is_visible !== false)
    .sort((a, b) => {
      if (a.order !== b.order) return a.order - b.order;
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });
}

export function fetchExperienceById(
  experienceId: string,
  signal?: AbortSignal
): Promise<ExperienceOut> {
  return apiGet<ExperienceOut>(`/experience/${encodeURIComponent(experienceId)}`, { signal });
}
