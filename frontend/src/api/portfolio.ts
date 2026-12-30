import { apiGet } from './client';
import type { PortfolioOut } from './types';

/**
 * Fetches `GET /portfolio` strictly without swallowing errors.
 * Note: in the current backend repo, `app/services/app_service.py` raises `NotImplementedError`
 * (HTTP 500) until implemented; consumers must render honest error/empty states rather than mock text.
 */
export function fetchPortfolioMeta(signal?: AbortSignal): Promise<PortfolioOut> {
  return apiGet<PortfolioOut>('/portfolio', { signal, timeoutMs: 4500 });
}
