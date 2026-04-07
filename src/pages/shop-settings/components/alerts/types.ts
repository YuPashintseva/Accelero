import type { Product, Alert } from '../../types';

export type AlertsProps = {
  shopId?: string;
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
