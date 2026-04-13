import type { TFunction } from 'i18next';

export function getNavLinks(t: TFunction, isAuthorized: boolean = false) {
  const defaultMenu = [
    { href: '#main', label: t('header.main') },
    { href: '#pricing', label: t('header.pricing') },
    { href: '#docs', label: t('header.documentation') },
  ];
  const authorizedMenu = [{ href: 'shops', label: t('header.myShops') }];
  if (isAuthorized) return [...defaultMenu, ...authorizedMenu];
  return defaultMenu;
}
