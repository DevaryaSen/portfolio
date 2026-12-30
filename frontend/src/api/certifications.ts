import { apiGet } from './client';
import type { CertOut } from './types';

export async function fetchCertifications(signal?: AbortSignal): Promise<CertOut[]> {
  const data = await apiGet<CertOut[]>('/certs', { signal });
  return data
    .filter((item) => item.is_visible !== false)
    .sort((a, b) => {
      if (a.order !== b.order) return a.order - b.order;
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });
}

export function fetchCertificationById(certId: string, signal?: AbortSignal): Promise<CertOut> {
  return apiGet<CertOut>(`/certs/${encodeURIComponent(certId)}`, { signal });
}
