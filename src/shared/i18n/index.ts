import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
//EN
import enCommon from './locales/en/common.json';
import enAuth from './locales/en/auth.json';
import enShopsPage from './locales/en/shopsPage.json';
import enShopSettingsPage from './locales/en/shopSettingsPage.json';
import enOnboardingPage from './locales/en/onboardingPage.json';
import enTokenInstructionsPage from './locales/en/tokenInstructionsPage.json';
//RU
import ruCommon from './locales/ru/common.json';
import ruAuth from './locales/ru/auth.json';
import ruShopsPage from './locales/ru/shopsPage.json';
import ruShopSettingsPage from './locales/ru/shopSettingsPage.json';
import ruOnboardingPage from './locales/ru/onboardingPage.json';
import ruTokenInstructionsPage from './locales/ru/tokenInstructionsPage.json';

const savedLanguage = localStorage.getItem('language') || 'en';

i18n.use(initReactI18next).init({
  resources: {
    en: {
      common: enCommon,
      auth: enAuth,
      shopsPage: enShopsPage,
      shopSettingsPage: enShopSettingsPage,
      onboardingPage: enOnboardingPage,
      tokenInstructionsPage: enTokenInstructionsPage,
    },
    ru: {
      common: ruCommon,
      auth: ruAuth,
      shopsPage: ruShopsPage,
      shopSettingsPage: ruShopSettingsPage,
      onboardingPage: ruOnboardingPage,
      tokenInstructionsPage: ruTokenInstructionsPage,
    },
  },
  lng: savedLanguage,
  fallbackLng: 'en',
  ns: [
    'common',
    'auth',
    'shopsPage',
    'shopSettingsPage',
    'onboardingPage',
    'tokenInstructionsPage',
  ],
  defaultNS: 'common',
  interpolation: {
    escapeValue: false,
  },
  showSupportNotice: false,
});

export default i18n;
