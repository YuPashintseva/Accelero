import { isDemoMode } from '../../demo/config';
import { clearToken, getToken } from '../../auth';

export class ApiError extends Error {
  constructor(public readonly status: number, message: string) {
    super(message);
    this.name = 'ApiError';
  }
}

function redirectToLogin() {
  if (typeof window !== 'undefined' && window.location.pathname !== '/login') {
    window.location.assign('/login');
  }
}

export async function requestJson<T>(
  input: RequestInfo | URL,
  init: RequestInit
): Promise<T> {
  if (isDemoMode) throw new Error('Live API requests are disabled in demo mode');

  const res = await fetch(input, init);
  if (res.status === 401 && !init.signal?.aborted) {
    const authorization = new Headers(init.headers).get('Authorization');
    const token = authorization ? getToken() : null;
    if (token && authorization === `Bearer ${token}`) {
      clearToken();
      redirectToLogin();
    }
  }

  const rawBody = await res.text();
  let data: unknown = null;
  if (rawBody.trim()) {
    try {
      data = JSON.parse(rawBody);
    } catch {
      if (res.ok) throw new ApiError(res.status, 'Invalid JSON response');
    }
  }

  if (!res.ok) {
    const maybeObj = data as { error?: unknown; message?: unknown } | null;
    const message =
      (typeof maybeObj?.error === 'string' ? maybeObj.error : undefined) ||
      (typeof maybeObj?.message === 'string' ? maybeObj.message : undefined) ||
      `Request failed (${res.status})`;
    throw new ApiError(res.status, message);
  }

  return data as T;
}

export function getAuthHeaders() {
  const token = getToken();
  if (!token) {
    redirectToLogin();
    throw new Error('Not authenticated');
  }

  return {
    Authorization: `Bearer ${token}`,
    Accept: 'application/json',
    'Content-Type': 'application/json',
  };
}

