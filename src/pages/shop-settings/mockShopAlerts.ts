export type MockAlert = {
  aiRecommendationId: number;
  id: number;
  message: string;
  payload: {
    additionalProp1: Record<string, unknown>;
  };
  productId: number;
  productSizeId: number;
  resolvedAt: string;
  scope: string;
  severity: number;
  shopId: number;
  status: string;
  triggeredAt: string;
  type: string;
};

export type MockAlertsApiResponse = {
  alerts: MockAlert[];
  limit: number;
  offset: number;
  total: number;
};

const ALL_MOCK_ALERTS: MockAlert[] = [
  {
    aiRecommendationId: 0,
    id: 1,
    message: 'Low stock detected for product size',
    payload: { additionalProp1: {} },
    productId: 101,
    productSizeId: 1001,
    resolvedAt: new Date('2026-04-01T10:15:00.000Z').toISOString(),
    scope: 'shop',
    severity: 2,
    shopId: 0,
    status: 'open',
    triggeredAt: new Date('2026-03-30T09:00:00.000Z').toISOString(),
    type: 'LOW_STOCK',
  },
  {
    aiRecommendationId: 0,
    id: 2,
    message: 'Price deviation detected for this product size',
    payload: { additionalProp1: {} },
    productId: 202,
    productSizeId: 2002,
    resolvedAt: new Date('2026-04-02T12:30:00.000Z').toISOString(),
    scope: 'shop',
    severity: 1,
    shopId: 0,
    status: 'resolved',
    triggeredAt: new Date('2026-04-01T08:30:00.000Z').toISOString(),
    type: 'PRICE_DEVIATION',
  },
];

export function getMockShopAlertsApiResponse({
  shopId,
  limit,
  offset,
}: {
  shopId: string;
  limit: number;
  offset: number;
}): MockAlertsApiResponse {
  const parsedShopId = Number(shopId);

  const enriched = ALL_MOCK_ALERTS.map((a) => ({
    ...a,
    shopId: Number.isFinite(parsedShopId) ? parsedShopId : 0,
  }));

  const total = enriched.length;
  const alerts = enriched.slice(offset, offset + limit);

  return {
    alerts,
    limit,
    offset,
    total,
  };
}

