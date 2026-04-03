export async function requestJson<T>(
  input: RequestInfo | URL,
  init: RequestInit
): Promise<T> {
  const res = await fetch(input, init);
  const rawBody = await res.text();
  const data = rawBody ? (JSON.parse(rawBody) as any) : null;

  if (!res.ok) {
    const message = data?.error || data?.message || 'Request failed';
    throw new Error(message);
  }

  return data as T;
}

export function getAuthHeaders() {
  const token = localStorage.getItem('token');
  if (!token) throw new Error('Not authenticated');

  return {
    Authorization: `Bearer ${token}`,
    Accept: 'application/json',
    'Content-Type': 'application/json',
  };
}

