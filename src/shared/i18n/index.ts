import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import enCommon from './locales/en/common.json';
import enAuth from './locales/en/auth.json';
import ruCommon from './locales/ru/common.json';
import ruAuth from './locales/ru/auth.json';

const savedLanguage = localStorage.getItem('language') || 'ru';

i18n.use(initReactI18next).init({
  resources: {
    en: {
      common: enCommon,
      auth: enAuth,
    },
    ru: {
      common: ruCommon,
      auth: ruAuth,
    },
  },
  lng: savedLanguage,
  fallbackLng: 'en',
  ns: ['common', 'auth'],
  defaultNS: 'common',
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
