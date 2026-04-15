import { API_ROUTE } from '../../globals';
import { getAuthHeaders, requestJson } from '../../shared/lib/api/client';
//import { getMockShopAlertsApiResponse } from './mockShopAlerts';
//import { DEFAULT_SHOP_ID } from '../../globals';
import type {
  AlertsApiResponse,
  Alert,
  ProductsApiResponse,
  CreateAlertPayload,
  CreateAlertResponse,
} from './types';

export type ShopAiSettings = {
  brandName: string;
  createdAt?: string;
  customRules: string;
  isActive: boolean;
  shopId: number;
  toneOfVoice: string;
  updatedAt?: string;
};

export type UpsertShopAiSettingsPayload = {
  brandName: string;
  customRules: string;
  isActive: boolean;
  toneOfVoice: string;
};

export async function fetchShopAlerts({
  shopId,
  limit,
  offset,
}: {
  shopId: number;
  limit: number;
  offset: number;
}): Promise<AlertsApiResponse> {
  //fix
  /*if (shopId === DEFAULT_SHOP_ID) {
    const mock = getMockShopAlertsApiResponse({ shopId, limit, offset });
    return {
      ...mock,
      alerts: mock.alerts.map((a) => ({
        id: a.id,
        productId: a.productId,
        productSizeId: a.productSizeId,
        status: a.status,
        type: a.type,
      })),
    };
  }*/

  const data = await requestJson<unknown>(
    `${API_ROUTE}v1/shops/${shopId}/alerts?limit=${limit}&offset=${offset}`,
    {
      method: 'GET',
      headers: getAuthHeaders(),
    }
  );

  const obj = data as {
    alerts?: unknown;
    limit?: unknown;
    offset?: unknown;
    total?: unknown;
  } | null;
  const alerts: Alert[] = Array.isArray(obj?.alerts)
    ? (obj?.alerts as Alert[])
    : [];

  return {
    alerts,
    limit: typeof obj?.limit === 'number' ? (obj.limit as number) : limit,
    offset: typeof obj?.offset === 'number' ? (obj.offset as number) : offset,
    total:
      typeof obj?.total === 'number' ? (obj.total as number) : alerts.length,
  };
}

export async function fetchProducts(
  shopId: string
): Promise<ProductsApiResponse> {
  return await requestJson<ProductsApiResponse>(
    `${API_ROUTE}v1/products?id=${shopId}`,
    {
      method: 'GET',
      headers: getAuthHeaders(),
    }
  );
}

export async function createAlert(
  payload: CreateAlertPayload,
  shopId: number
): Promise<CreateAlertResponse> {
  return await requestJson<CreateAlertResponse>(
    `${API_ROUTE}v1/shops/${shopId}/alerts`,
    {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    }
  );
}

export async function updateAlert({
  shopId,
  alertId,
  payload,
}: {
  shopId: number;
  alertId: number;
  payload: CreateAlertPayload;
}): Promise<CreateAlertResponse> {
  return await requestJson<CreateAlertResponse>(
    `${API_ROUTE}v1/shops/${shopId}/alerts/${alertId}`,
    {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    }
  );
}

export async function deleteAlert({
  shopId,
  alertId,
}: {
  shopId: number;
  alertId: number;
}): Promise<CreateAlertResponse> {
  return await requestJson<CreateAlertResponse>(
    `${API_ROUTE}v1/shops/${shopId}/alerts/${alertId}`,
    {
      method: 'DELETE',
      headers: getAuthHeaders(),
    }
  );
}

export async function fetchShopAiSettings(
  shopId: number
): Promise<ShopAiSettings | null> {
  const res = await fetch(`${API_ROUTE}v1/shops/${shopId}/ai-settings`, {
    method: 'GET',
    headers: getAuthHeaders(),
  });

  if (res.status === 404) return null;

  const rawBody = await res.text();
  const data: unknown = rawBody ? JSON.parse(rawBody) : null;

  if (!res.ok) {
    const maybeObj = data as { error?: unknown; message?: unknown } | null;
    const message =
      (typeof maybeObj?.error === 'string' ? maybeObj.error : undefined) ||
      (typeof maybeObj?.message === 'string' ? maybeObj.message : undefined) ||
      'Request failed';
    throw new Error(message);
  }

  const obj = data as Partial<ShopAiSettings> | null;
  return {
    brandName: typeof obj?.brandName === 'string' ? obj.brandName : '',
    createdAt: typeof obj?.createdAt === 'string' ? obj.createdAt : undefined,
    customRules: typeof obj?.customRules === 'string' ? obj.customRules : '',
    isActive: typeof obj?.isActive === 'boolean' ? obj.isActive : true,
    shopId: typeof obj?.shopId === 'number' ? obj.shopId : shopId,
    toneOfVoice: typeof obj?.toneOfVoice === 'string' ? obj.toneOfVoice : '',
    updatedAt: typeof obj?.updatedAt === 'string' ? obj.updatedAt : undefined,
  };
}

export async function upsertShopAiSettings(
  shopId: number,
  payload: UpsertShopAiSettingsPayload
): Promise<ShopAiSettings> {
  return await requestJson<ShopAiSettings>(
    `${API_ROUTE}v1/shops/${shopId}/ai-settings`,
    {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    }
  );
}
