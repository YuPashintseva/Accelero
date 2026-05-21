import type { TFunction } from 'i18next';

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
