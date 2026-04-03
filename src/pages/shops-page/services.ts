import { API_ROUTE } from '../../globals';
import { getAuthHeaders, requestJson } from '../../shared/lib/api/client';
import type { Shop, ShopsApiResponse } from './types';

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
