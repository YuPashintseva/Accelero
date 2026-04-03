import { API_ROUTE } from '../../globals';
import { getAuthHeaders, requestJson } from '../../shared/lib/api/client';
import { getMockShopAlertsApiResponse } from './mockShopAlerts';

export type Alert = {
  id: number;
  productId: number;
  productSizeId: number;
  status: string;
  type: string;
};

export type AlertsApiResponse = {
  alerts: Alert[];
  limit: number;
  offset: number;
  total: number;
};

export async function fetchShopAlerts({
  shopId,
  limit,
  offset,
}: {
  shopId: string;
  limit: number;
  offset: number;
}): Promise<AlertsApiResponse> {
  if (shopId === 'mock') {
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
  }

  const data = await requestJson<any>(
    `${API_ROUTE}v1/shops/${shopId}/alerts?limit=${limit}&offset=${offset}`,
    {
      method: 'GET',
      headers: getAuthHeaders(),
    }
  );

  const alerts: Alert[] = Array.isArray(data?.alerts)
    ? data.alerts.map((a: any) => ({
        id: a.id,
        productId: a.productId,
        productSizeId: a.productSizeId,
        status: a.status,
        type: a.type,
      }))
    : [];

  return {
    alerts,
    limit: typeof data?.limit === 'number' ? data.limit : limit,
    offset: typeof data?.offset === 'number' ? data.offset : offset,
    total: typeof data?.total === 'number' ? data.total : alerts.length,
  };
}

