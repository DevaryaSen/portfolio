import type { ApiErrorEnvelope } from './types';

const rawApiUrl = (
  (import.meta.env.VITE_API_URL as string | undefined) ??
  (import.meta.env.VITE_API_BASE_URL as string | undefined) ??
  ''
).trim();

/**
 * Env-driven API base URL with trailing slashes stripped.
 * Set `VITE_API_URL` in Vercel (production) to your Render FastAPI origin.
 * Leave unset in local development to use the same-origin `/api` proxy.
 */
export const API_BASE_URL = (rawApiUrl.length > 0 ? rawApiUrl : '/api').replace(/\/+$/, '');

export class ApiClientError extends Error {
  readonly status: number;
  readonly code: string;

  constructor(status: number, code: string, message: string) {
    super(message);
    this.name = 'ApiClientError';
    this.status = status;
    this.code = code;
  }
}

export async function apiGet<T>(
  path: string,
  options?: { signal?: AbortSignal; timeoutMs?: number }
): Promise<T> {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const url = `${API_BASE_URL}${normalizedPath}`;

  const controller = new AbortController();
  const timeoutMs = options?.timeoutMs ?? 8000;
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);

  if (options?.signal) {
    if (options.signal.aborted) {
      window.clearTimeout(timer);
      controller.abort();
    } else {
      options.signal.addEventListener('abort', () => controller.abort(), { once: true });
    }
  }

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });

    if (!response.ok) {
      let code = 'http_error';
      let message = `Request failed (${response.status})`;
      try {
        const body = (await response.json()) as Partial<ApiErrorEnvelope>;
        if (body?.error?.code) code = body.error.code;
        if (body?.error?.message) message = body.error.message;
      } catch {
        // Response wasn't JSON; keep fallback message.
      }
      throw new ApiClientError(response.status, code, message);
    }

    return (await response.json()) as T;
  } catch (err) {
    if (err instanceof ApiClientError) throw err;
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw new ApiClientError(0, 'timeout', 'Request timed out while contacting the API.');
    }
    throw new ApiClientError(
      0,
      'network_error',
      'Could not reach the portfolio API. Make sure the backend is running.'
    );
  } finally {
    window.clearTimeout(timer);
  }
}
