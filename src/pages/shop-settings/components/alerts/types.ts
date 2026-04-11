import type { Product, Alert } from '../../types';

export type AlertsProps = {
  shopId: number;
  products: Product[];
  productsLoading: boolean;
  productsError: string | null;
};

export type AlertsDataState = {
  loading: boolean;
  error: string | null;
  items: Alert[];
  total: number;
};
