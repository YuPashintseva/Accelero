import { jwtDecode } from 'jwt-decode';

export type GoogleUser = {
  name?: string;
  email?: string;
  picture?: string;
  sub?: string;
};

const TOKEN_KEY = 'token';

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function isUserAuthorized(): boolean {
  return !!getToken();
}

export function setToken(token: string) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
}

export function getGoogleUser(): GoogleUser | null {
  const token = getToken();
  if (!token) return null;

  try {
    return jwtDecode<GoogleUser>(token);
  } catch {
    return null;
  }
}
