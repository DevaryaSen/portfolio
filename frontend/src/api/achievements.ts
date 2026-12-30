import { apiGet } from './client';
import type { AchievementOut } from './types';

export async function fetchAchievements(signal?: AbortSignal): Promise<AchievementOut[]> {
  const data = await apiGet<AchievementOut[]>('/achievements', { signal });
  return data
    .filter((item) => item.is_visible !== false)
    .sort((a, b) => {
      if (a.order !== b.order) return a.order - b.order;
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });
}

export function fetchAchievementById(
  achievementId: string,
  signal?: AbortSignal
): Promise<AchievementOut> {
  return apiGet<AchievementOut>(`/achievements/${encodeURIComponent(achievementId)}`, { signal });
}
