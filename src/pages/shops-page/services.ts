import { API_ROUTE } from '../../globals';

export type Shop = {
  id: number;
  userId: number;
  marketplace: string;
  name: string;
  isActive: boolean;
  createdAt: string;
};

type ShopsApiResponse = Shop[] | { shops: Shop[] };

//fix this function
async function requestJson<T>(
  input: RequestInfo,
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

function getAuthHeaders() {
  const token = localStorage.getItem('token');
  if (!token) throw new Error('Not authenticated');

  return {
    Authorization: `Bearer ${token}`,
    Accept: 'application/json',
    'Content-Type': 'application/json',
  };
}

export async function fetchShops(): Promise<ShopsApiResponse> {
  return await requestJson<ShopsApiResponse>(`${API_ROUTE}v1/shops`, {
    method: 'GET',
    headers: getAuthHeaders(),
  });
}

export type CreateShopPayload = {
  apiToken: string;
  marketplace: 'wildberries';
  name: string;
};

export async function createShop(payload: CreateShopPayload): Promise<Shop> {
  return await requestJson<Shop>(`${API_ROUTE}v1/shops`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(payload),
  });
}
