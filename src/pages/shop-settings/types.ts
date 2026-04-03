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
