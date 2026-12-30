import { apiGet } from './client';
import type { HealthOut } from './types';

export function fetchHealth(signal?: AbortSignal): Promise<HealthOut> {
  return apiGet<HealthOut>('/health', { signal, timeoutMs: 3000 });
}
