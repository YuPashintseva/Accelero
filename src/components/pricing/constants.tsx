export type BillingPeriod = {
  months: number;
  discountPercent: number;
};

export type Plan = {
  monthlyPrice: Record<PricingCurrency, number>;
  nameKey: string;
  planKey: string;
  periodKey: string;
  descriptionKey: string;
  featureKeys: string[];
  ctaKey: string;
  featured?: boolean;
};

export type PricingCurrency = 'usd' | 'kzt' | 'rub';

export const pricingCurrencyLabelKeys: Record<PricingCurrency, string> = {
  usd: 'pricing.currencyToggle.usd',
  kzt: 'pricing.currencyToggle.kzt',
  rub: 'pricing.currencyToggle.rub',
};

export const pricingCurrencyUnitKeys: Record<PricingCurrency, string> = {
  usd: 'pricing.currencyUsd',
  kzt: 'pricing.currency',
  rub: 'pricing.currencyRub',
};

export function getPlanMonthlyPrice(
  plan: Plan,
  currency: PricingCurrency
): number {
  return plan.monthlyPrice[currency];
}

export const billingPeriods: BillingPeriod[] = [
  { months: 1, discountPercent: 0 },
  { months: 3, discountPercent: 10 },
  { months: 6, discountPercent: 20 },
  { months: 12, discountPercent: 30 },
];

export function getBillingOriginalTotal(
  monthlyPrice: number,
  months: number
): number {
  return monthlyPrice * months;
}

export function getBillingTotal(
  monthlyPrice: number,
  months: number,
  discountPercent: number
): number {
  return Math.round(monthlyPrice * months * (1 - discountPercent / 100));
}

export function getBillingSavings(
  monthlyPrice: number,
  months: number,
  discountPercent: number
): number {
  return (
    getBillingOriginalTotal(monthlyPrice, months) -
    getBillingTotal(monthlyPrice, months, discountPercent)
  );
}

export const plans: Plan[] = [
  {
    monthlyPrice: { usd: 19, kzt: 9800, rub: 1490 },
    planKey: 'starter',
    nameKey: 'pricing.plans.starter.name',
    periodKey: 'pricing.period',
    descriptionKey: 'pricing.plans.starter.description',
    featureKeys: [
      'pricing.plans.starter.features.0',
      'pricing.plans.starter.features.1',
      'pricing.plans.starter.features.2',
      'pricing.plans.starter.features.3',
      'pricing.plans.starter.features.4',
      'pricing.plans.starter.features.5',
      'pricing.plans.starter.features.6',
      'pricing.plans.starter.features.7',
      'pricing.plans.starter.features.8',
      'pricing.plans.starter.features.9',
    ],
    ctaKey: 'pricing.plans.starter.cta',
    featured: false,
  },
  {
    monthlyPrice: { usd: 39, kzt: 19700, rub: 2990 },
    planKey: 'business',
    nameKey: 'pricing.plans.business.name',
    periodKey: 'pricing.period',
    descriptionKey: 'pricing.plans.business.description',
    featureKeys: [
      'pricing.plans.business.features.0',
      'pricing.plans.business.features.1',
      'pricing.plans.business.features.2',
      'pricing.plans.business.features.3',
      'pricing.plans.business.features.4',
      'pricing.plans.business.features.5',
      'pricing.plans.business.features.6',
      'pricing.plans.business.features.7',
      'pricing.plans.business.features.8',
      'pricing.plans.business.features.9',
      'pricing.plans.business.features.10',
      'pricing.plans.business.features.11',
    ],
    ctaKey: 'pricing.plans.business.cta',
  },
  {
    monthlyPrice: { usd: 79, kzt: 39500, rub: 5990 },
    planKey: 'pro',
    nameKey: 'pricing.plans.pro.name',
    periodKey: 'pricing.period',
    descriptionKey: 'pricing.plans.pro.description',
    featureKeys: [
      'pricing.plans.pro.features.0',
      'pricing.plans.pro.features.1',
      'pricing.plans.pro.features.2',
      'pricing.plans.pro.features.3',
      'pricing.plans.pro.features.4',
    ],
    ctaKey: 'pricing.plans.pro.cta',
    featured: true,
  },
];
