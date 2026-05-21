import { API_ROUTE } from '../globals';
import { getToken } from '../shared/auth';

export async function register_user(email: string, password: string) {
  const res = await fetch(`${API_ROUTE}v1/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    throw {
      status: res.status,
      message: data?.error || 'Request failed',
    };
  }
  return data;
}

export async function login_user(email: string, password: string) {
  const res = await fetch(`${API_ROUTE}v1/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    throw {
      status: res.status,
      message: data?.error || 'Request failed',
    };
  }
  return data;
}

export async function logout_user() {
  const token = getToken();
  if (!token) return null;

  const res = await fetch(`${API_ROUTE}v1/auth/logout`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  });
  const data = await res.json().catch(() => null);
  // Session may already be invalid on the server — still clear local state.
  if (!res.ok && res.status !== 401) {
    throw {
      status: res.status,
      message: data?.error || 'Request failed',
    };
  }
  return data;
}
