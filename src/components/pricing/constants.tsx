export type Plan = {
  price: number;
  nameKey: string;
  currencyKey: string;
  periodKey: string;
  descriptionKey: string;
  featureKeys: string[];
  ctaKey: string;
  featured?: boolean;
};

export const plans: Plan[] = [
  {
    price: 4500,
    nameKey: 'pricing.plans.starter.name',
    currencyKey: 'pricing.currency',
    periodKey: 'pricing.period',
    descriptionKey: 'pricing.plans.starter.description',
    featureKeys: [
      'pricing.plans.starter.features.0',
      'pricing.plans.starter.features.1',
      'pricing.plans.starter.features.2',
      'pricing.plans.starter.features.3',
    ],
    ctaKey: 'pricing.plans.starter.cta',
    featured: false,
  },
  {
    price: 9900,
    nameKey: 'pricing.plans.turbo.name',
    currencyKey: 'pricing.currency',
    periodKey: 'pricing.period',
    descriptionKey: 'pricing.plans.turbo.description',
    featureKeys: [
      'pricing.plans.turbo.features.0',
      'pricing.plans.turbo.features.1',
      'pricing.plans.turbo.features.2',
      'pricing.plans.turbo.features.3',
    ],
    ctaKey: 'pricing.plans.turbo.cta',
  },
];
