export const ALERT_TYPES = ['stock_zero', 'stock_low', 'price_drop'] as const;
export type AlertType = (typeof ALERT_TYPES)[number];

export type Alert = {
  id: number;
  shopId: number;
  productId: number | number[] | null;
  productSizeId: number;
  type: AlertType | string;
  severity: string;
  status: string;
  message: string;
  payload: {
    mode?: string;
    percent?: number;
    amount?: number;
  } | null;
  scope: string;
  triggeredAt: string;
  resolvedAt: string;
  aiRecommendationId: number;
};

export type AlertsApiResponse = {
  alerts: Alert[];
  limit: number;
  offset: number;
  total: number;
};

export type Product = {
  brand: string;
  category: string;
  createdAt: string;
  description: string;
  externalId: string;
  id: number;
  imageUrl: string;
  shopId: number;
  title: string;
  updatedAt: string;
  url: string;
};

export type ProductsApiResponse = Product[];

export type CreateAlertPayload = {
  type: 'stock_zero' | 'stock_low' | 'price_drop';
  productId?: number | number[];
  payload?: {
    percent?: number;
    amount?: number;
    mode: 'any' | 'all';
  };
};

export type CreateAlertResponse = {
  aiRecommendationId: number;
  id: number;
  message: string;
  payload: unknown;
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
