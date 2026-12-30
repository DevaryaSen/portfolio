import { apiGet } from './client';
import type { ProjectOut } from './types';

function sortContent<T extends { order: number; created_at: string; is_visible: boolean }>(
  items: T[]
): T[] {
  return items
    .filter((item) => item.is_visible !== false)
    .sort((a, b) => {
      if (a.order !== b.order) return a.order - b.order;
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });
}

export async function fetchProjects(signal?: AbortSignal): Promise<ProjectOut[]> {
  const data = await apiGet<ProjectOut[]>('/projects', { signal });
  return sortContent(data);
}

export function fetchProjectById(projectId: string, signal?: AbortSignal): Promise<ProjectOut> {
  return apiGet<ProjectOut>(`/projects/${encodeURIComponent(projectId)}`, { signal });
}
