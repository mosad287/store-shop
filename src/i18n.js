import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import HttpApi from 'i18next-http-backend';

// Initialize i18next with HTTP backend and browser language detector
i18n
  // load translation using http -> /public/locales/{{lng}}/{{ns}}.json
  .use(HttpApi)
  // detect user language
  .use(LanguageDetector)
  // pass the i18n instance to react-i18next.
  .use(initReactI18next)
  .init({
    supportedLngs: ['en', 'ar'],
    fallbackLng: 'en',
    debug: false,
    ns: ['translation', 'common'],
    defaultNS: 'translation',
    backend: {
      // path where resources get loaded from
      loadPath: '/locales/{{lng}}/{{ns}}.json'
    },
    detection: {
      // order and from where user language should be detected
      order: ['localStorage', 'navigator', 'htmlTag', 'path', 'subdomain'],
      // keys or params to lookup language from
      caches: ['localStorage']
    },
    react: {
      useSuspense: true
    },
    interpolation: {
      escapeValue: false // react already safes from xss
    }
  });

// Update document direction (RTL/LTR) on language changes
i18n.on('languageChanged', (lng) => {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = lng;
    document.documentElement.dir = lng && lng.startsWith('ar') ? 'rtl' : 'ltr';
  }
});

export default i18n;
