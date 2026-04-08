import { API_ROUTE } from '../globals';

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
  const res = await fetch(`${API_ROUTE}v1/auth/logout`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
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
