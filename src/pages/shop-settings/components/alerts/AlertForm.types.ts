import type { AlertType } from '../../types';

export type AlertFormValues = {
  alertType?: AlertType;
  stockLowMin?: number | null;
  priceDropMinAmount?: number | null;
  priceDropMinPercent?: number | null;
  productIds?: number[];
};

