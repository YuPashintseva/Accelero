import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import enCommon from './locales/en/common.json';
import enAuth from './locales/en/auth.json';
import enShopsPage from './locales/en/shopsPage.json';
import ruCommon from './locales/ru/common.json';
import ruAuth from './locales/ru/auth.json';
import ruShopsPage from './locales/ru/shopsPage.json';

const savedLanguage = localStorage.getItem('language') || 'ru';

i18n.use(initReactI18next).init({
  resources: {
    en: {
      common: enCommon,
      auth: enAuth,
      shopsPage: enShopsPage,
    },
    ru: {
      common: ruCommon,
      auth: ruAuth,
      shopsPage: ruShopsPage,
    },
  },
  lng: savedLanguage,
  fallbackLng: 'en',
  ns: ['common', 'auth', 'shopsPage'],
  defaultNS: 'common',
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
