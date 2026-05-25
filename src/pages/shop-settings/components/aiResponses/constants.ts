import type { TFunction } from 'i18next';

export const TEMPLATE_CATEGORIES = ['positive', 'neutral', 'negative'] as const;

export type TemplateCategory = (typeof TEMPLATE_CATEGORIES)[number];

/** Filled stars shown next to the category rating label */
export const TEMPLATE_CATEGORY_STAR_COUNT: Record<TemplateCategory, number> = {
  positive: 5,
  neutral: 3,
  negative: 2,
};

export type TemplateFormValue = {
  customPrompt?: string;
  toneVoiceOverride?: string;
  enabled?: boolean;
  id?: number;
};

export type TemplatesFormValues = Partial<
  Record<TemplateCategory, TemplateFormValue>
>;

export type ShopAiTemplatePayload = {
  category: TemplateCategory;
  customPrompt: string;
  enabled: boolean;
  id: number;
  toneVoiceOverride: string;
};

export function getTonesList(t: TFunction, textRoute: string) {
  return [
    {
      value: 'standard',
      label: t(`${textRoute}.tones.standard`),
    },
    {
      value: 'friendly',
      label: t(`${textRoute}.tones.friendly`),
    },
    {
      value: 'official',
      label: t(`${textRoute}.tones.official`),
    },
    {
      value: 'empathic',
      label: t(`${textRoute}.tones.empathic`),
    },
    {
      value: 'minimalist',
      label: t(`${textRoute}.tones.minimalist`),
    },
  ];
}

export function getTonesListWithGeneralOverride(
  t: TFunction,
  textRoute: string
) {
  return [
    {
      value: '',
      label: t(`${textRoute}.tones.useGeneral`),
    },
    ...getTonesList(t, textRoute),
  ];
}

export function getDefaultTemplatesFormValues(): TemplatesFormValues {
  return Object.fromEntries(
    TEMPLATE_CATEGORIES.map((category) => [
      category,
      {
        customPrompt: '',
        toneVoiceOverride: '',
        enabled: true,
        id: 0,
      },
    ])
  ) as TemplatesFormValues;
}

export function mapTemplatesToForm(
  templates?: Array<{
    category: string;
    customPrompt: string;
    enabled: boolean;
    id: number;
    toneVoiceOverride: string;
  }>
): TemplatesFormValues {
  const defaults = getDefaultTemplatesFormValues();

  if (!templates?.length) {
    return defaults;
  }

  for (const category of TEMPLATE_CATEGORIES) {
    const found = templates.find((item) => item.category === category);
    if (found) {
      defaults[category] = {
        customPrompt: found.customPrompt ?? '',
        toneVoiceOverride: found.toneVoiceOverride ?? '',
        enabled: found.enabled ?? true,
        id: found.id ?? 0,
      };
    }
  }

  return defaults;
}

export function mapFormToTemplates(
  templates: TemplatesFormValues | undefined
): ShopAiTemplatePayload[] {
  return TEMPLATE_CATEGORIES.map((category) => {
    const item = templates?.[category];
    const customPrompt = String(item?.customPrompt ?? '').trim();
    const toneVoiceOverride = String(item?.toneVoiceOverride ?? '').trim();

    return {
      category,
      customPrompt,
      enabled: item?.enabled ?? true,
      id: typeof item?.id === 'number' ? item.id : 0,
      toneVoiceOverride,
    };
  });
}

export function getResponseLengthList(t: TFunction, textRoute: string) {
  return [
    {
      value: 'short',
      label: t(`${textRoute}.responseLengthOptions.short`),
    },
    {
      value: 'medium',
      label: t(`${textRoute}.responseLengthOptions.medium`),
    },
    {
      value: 'long',
      label: t(`${textRoute}.responseLengthOptions.long`),
    },
  ];
}

export function getAddressingTypeList(t: TFunction, textRoute: string) {
  return [
    {
      value: 'ty',
      label: t(`${textRoute}.addressingOptions.ty`),
    },
    {
      value: 'vy',
      label: t(`${textRoute}.addressingOptions.vy`),
    },
  ];
}

export function getEmojiModeList(t: TFunction, textRoute: string) {
  return [
    {
      value: 'none',
      label: t(`${textRoute}.emojiModeOptions.none`),
    },
    {
      value: 'minimal',
      label: t(`${textRoute}.emojiModeOptions.minimal`),
    },
    {
      value: 'expressive',
      label: t(`${textRoute}.emojiModeOptions.expressive`),
    },
  ];
}
