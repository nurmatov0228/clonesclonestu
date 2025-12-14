import i18n from 'i18next';  // i18next asosiy kutubxonasini import qiladi - ko'p tilli lokalizatsiya boshqaruvi. [memory:1]
import { initReactI18next } from 'react-i18next';  // React bilan integratsiya uchun adapter - komponentlarda `t('key')` ishlatish imkonini beradi. [memory:1]
import LanguageDetector from 'i18next-browser-languagedetector';  // Brauzer tilini avtomatik aniqlovchi - foydalanuvchi tilini localStorage/navigator dan oladi. [memory:1]

import en from './locales/en/translation.json';  // Inglizcha tarjimalar JSON faylini import qiladi. [memory:1]
import ru from './locales/ru/translation.json';  // Ruscha tarjimalar JSON faylini import qiladi. [memory:1]
import uz from './locales/uz/translation.json';  // O'zbekcha tarjimalar JSON faylini import qiladi - loyiha o'zbek foydalanuvchilari uchun. [memory:1]

i18n  // i18n obyektini sozlaydi (chain pattern).
  .use(LanguageDetector)  // Avval til detektorini qo'shadi - foydalanuvchi tilini avtomatik aniqlaydi.
  .use(initReactI18next)  // Keyin React adapterini qo'shadi - hook va HOC lar ishlaydi.
  .init({  // i18n ni ishga tushiradi - konfiguratsiya obyektini qabul qiladi.
    resources: {  // Barcha tillar uchun tarjimalar lug'ati.
      en: { translation: en },  // Inglizcha namespace: 'translation'.
      ru: { translation: ru },  // Ruscha namespace.
      uz: { translation: uz },  // O'zbekcha namespace.
    },
    fallbackLng: 'en',  // Agar tanlangan til topilmasa, inglizchaga o'tadi (xavfsizlik).
    interpolation: { escapeValue: false },  // React da XSS himoyasi React o'zi qilgani uchun escape o'chirilgan.
    detection: {  // Til aniqlash sozlamalari.
      order: ['localStorage', 'navigator'],  // 1. localStorage tekshiradi, 2. brauzer tiliga qaraydi.
      caches: ['localStorage'],  // Tanlangan tilni localStorage da saqlaydi (keyingi tashriflarda eslaydi).
    },
  });  // init tugaydi - endi barcha joyda `t('header.welcome')` ishlaydi.

export default i18n;  // Sozlangan i18n ni export qiladi - App komponentlarida foydalanish mumkin.