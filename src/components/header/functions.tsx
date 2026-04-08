import type { TFunction } from 'i18next';

export function getNavLinks(t: TFunction) {
  return [
    { href: '#main', label: t('header.main') },
    { href: '#features', label: t('header.features') },
    { href: '#pricing', label: t('header.pricing') },
    { href: '#docs', label: t('header.documentation') },
  ];
}
