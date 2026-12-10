import { API_ROUTE } from '../../globals';
import { getAuthHeaders, requestJson } from '../../shared/lib/api/client';
import type {
  Shop,
  ShopsApiResponse,
  CreateShopPayload,
  CreateTelegramLinkResponse,
} from './types';

export async function fetchShops(signal?: AbortSignal): Promise<Shop[]> {
  const data = await requestJson<ShopsApiResponse>(`${API_ROUTE}v1/shops`, {
    method: 'GET',
    headers: getAuthHeaders(),
    signal,
  });
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.shops)) return data.shops;
  throw new Error('Invalid shops response');
}

export async function createShop(payload: CreateShopPayload): Promise<Shop> {
  return await requestJson<Shop>(`${API_ROUTE}v1/shops`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(payload),
  });
}

export async function createTelegramLink(): Promise<CreateTelegramLinkResponse> {
  return await requestJson<CreateTelegramLinkResponse>(`${API_ROUTE}v1/auth/link-telegram`, {
    method: 'POST',
    headers: getAuthHeaders(),
  });
}
