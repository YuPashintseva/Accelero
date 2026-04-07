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

export async function fetchShopAlerts({
  shopId,
  limit,
  offset,
}: {
  shopId: string;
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

  const data = await requestJson<any>(
    `${API_ROUTE}v1/shops/${shopId}/alerts?limit=${limit}&offset=${offset}`,
    {
      method: 'GET',
      headers: getAuthHeaders(),
    }
  );

  const alerts: Alert[] = Array.isArray(data?.alerts) ? data.alerts : [];

  return {
    alerts,
    limit: typeof data?.limit === 'number' ? data.limit : limit,
    offset: typeof data?.offset === 'number' ? data.offset : offset,
    total: typeof data?.total === 'number' ? data.total : alerts.length,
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
