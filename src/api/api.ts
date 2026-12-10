import { API_ROUTE } from '../globals';
import { getToken } from '../shared/auth';
import { ApiError, requestJson } from '../shared/lib/api/client';

async function authenticate(action: 'login' | 'register' | 'google', credentials: object) {
  const data = await requestJson<{ accessToken?: unknown } | null>(
    `${API_ROUTE}v1/auth/${action}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    }
  );

  if (typeof data?.accessToken !== 'string' || !data.accessToken.trim()) {
    throw new Error('Authentication response did not contain an access token');
  }
  return data.accessToken;
}

export function registerUser(email: string, password: string) {
  return authenticate('register', { email, password });
}

export function loginUser(email: string, password: string) {
  return authenticate('login', { email, password });
}

export function loginWithGoogle(idToken: string) {
  return authenticate('google', { idToken });
}

export async function logoutUser() {
  const token = getToken();
  if (!token) return;

  try {
    await requestJson<unknown>(`${API_ROUTE}v1/auth/logout`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    });
  } catch (error) {
    if (!(error instanceof ApiError && error.status === 401)) throw error;
  }
}
