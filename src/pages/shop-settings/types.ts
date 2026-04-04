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
  externalID: string;
  id: number;
  imageURL: string;
  shopID: number;
  title: string;
  updatedAt: string;
  url: string;
};

export type ProductsApiResponse = Product[];
