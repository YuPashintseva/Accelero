export const ALERT_TYPES = ['stock_zero', 'stock_low', 'price_drop'] as const;
export type AlertType = (typeof ALERT_TYPES)[number];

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

export type Product = {
  brand: string;
  category: string;
  createdAt: string;
  description: string;
  externalId: string;
  id: number;
  imageURL: string;
  shopId: number;
  title: string;
  updatedAt: string;
  url: string;
};

export type ProductsApiResponse = Product[];
