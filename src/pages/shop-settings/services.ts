import { isDemoMode } from '../../shared/demo/config';
import { demoData } from '../../shared/demo/data';
import { API_ROUTE } from '../../globals';
import { ApiError, getAuthHeaders, requestJson } from '../../shared/lib/api/client';
import type {
  AlertsApiResponse,
  Alert,
  ProductsApiResponse,
  CreateAlertPayload,
  CreateAlertResponse,
} from './types';

export type ShopAiTemplateCategory = 'positive' | 'neutral' | 'negative';

export type ShopAiTemplate = {
  category: ShopAiTemplateCategory;
  customPrompt: string;
  enabled: boolean;
  id: number;
  toneVoiceOverride: string;
};

export type ShopAiSettings = {
  addressing: string;
  brandDescription: string;
  brandName: string;
  createdAt: string;
  emojiMode: string;
  id: number;
  isActive: boolean;
  representativeName: string;
  responseLength: string;
  rules: {
    id: number;
    orderIndex: number;
    ruleText: string;
    ruleType: string;
  }[];
  shopId: number;
  signature: string;
  templates: ShopAiTemplate[];
  toneOfVoice: string;
  updatedAt: string;
};

export type UpsertShopAiSettingsPayload = {
  toneOfVoice: string;
  responseLength: string;
  addressing: string;
  emojiMode: string;
  isActive: boolean;
  brandName: string;
  brandDescription: string;
  representativeName: string;
  signature: string;
};

export type UpsertShopAiTemplatePayload = {
  customPrompt: string;
  enabled: boolean;
  toneVoiceOverride: string;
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
  if (isDemoMode) return demoData.listAlerts(shopId, limit, offset);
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
  shopId: string,
  signal?: AbortSignal
): Promise<ProductsApiResponse> {
  if (isDemoMode) {
    signal?.throwIfAborted();
    return demoData.listProducts(Number(shopId));
  }
  return await requestJson<ProductsApiResponse>(
    `${API_ROUTE}v1/products?id=${encodeURIComponent(shopId)}`,
    {
      method: 'GET',
      headers: getAuthHeaders(),
      signal,
    }
  );
}

export async function createAlert(
  payload: CreateAlertPayload,
  shopId: number
): Promise<void> {
  if (isDemoMode) {
    demoData.saveAlert(shopId, payload);
    return;
  }
  await requestJson<CreateAlertResponse>(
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
}): Promise<void> {
  if (isDemoMode) {
    demoData.saveAlert(shopId, payload, alertId);
    return;
  }
  await requestJson<CreateAlertResponse>(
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
}): Promise<void> {
  if (isDemoMode) {
    demoData.deleteAlert(shopId, alertId);
    return;
  }
  await requestJson<CreateAlertResponse>(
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
  if (isDemoMode) return demoData.getAiSettings(shopId);
  try {
    return await requestJson<ShopAiSettings | null>(
      `${API_ROUTE}v1/shops/${shopId}/ai-settings`,
      { method: 'GET', headers: getAuthHeaders() }
    );
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}

export async function upsertShopAiSettings(
  shopId: number,
  payload: UpsertShopAiSettingsPayload
): Promise<ShopAiSettings> {
  if (isDemoMode) return demoData.saveAiSettings(shopId, payload);
  return await requestJson<ShopAiSettings>(
    `${API_ROUTE}v1/shops/${shopId}/ai-settings`,
    {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    }
  );
}

export async function upsertShopAiTemplate(
  shopId: number,
  category: ShopAiTemplateCategory,
  payload: UpsertShopAiTemplatePayload
): Promise<ShopAiTemplate> {
  if (isDemoMode) return demoData.saveAiTemplate(shopId, category, payload);
  return await requestJson<ShopAiTemplate>(
    `${API_ROUTE}v1/shops/${shopId}/ai-settings/templates/${category}`,
    {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    }
  );
}
