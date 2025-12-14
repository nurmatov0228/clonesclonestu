import { ReportHandler } from 'web-vitals';  // web-vitals kutubxonasidan ReportHandler tipini import qiladi - performens metrikalarini qabul qiluvchi funksiya turi. [memory:1]

const reportWebVitals = (onPerfEntry?: ReportHandler) => {  // reportWebVitals funksiyasi: onPerfEntry (ixtiyoriy) callback parametrini qabul qiladi - metrikalarni qayta ishlash uchun. [memory:1]
  if (onPerfEntry && onPerfEntry instanceof Function) {  // Agar callback berilgan va u haqiqatan ham funksiya bo'lsa, davom etadi (xavfsizlik tekshiruvi). [memory:1]
    import('web-vitals').then(({ getCLS, getFID, getFCP, getLCP, getTTFB }) => {  // web-vitals ni dinamik import qiladi (bundle optimizatsiyasi - faqat kerak bo'lganda yuklaydi). [memory:1]
      getCLS(onPerfEntry);   // Cumulative Layout Shift - sahifa elementlari kutilmaganda siljishini o'lchaydi (foydalanuvchi tajribasi uchun muhim). [memory:1]
      getFID(onPerfEntry);   // First Input Delay - birinchi marta foydalanuvchi bosganda kechikish (interaktivlik tezligi). [memory:1]
      getFCP(onPerfEntry);   // First Contentful Paint - birinchi matn/rasm paydo bo'lish vaqti (vizual yuklanish). [memory:1]
      getLCP(onPerfEntry);   // Largest Contentful Paint - eng katta kontent bloki to'liq yuklanish vaqti (asosiy sahifa tezligi). [memory:1]
      getTTFB(onPerfEntry);  // Time to First Byte - serverdan birinchi bayt kelish vaqti (server javob tezligi). [memory:1]
    });
  }
};  // Har bir Core Web Vital metrikasini o'lchab, callback ga uzatadi - Google Lighthouse/PageSpeed uchun standart.

export default reportWebVitals;  // Funksiyani export qiladi - index.js da import qilinib, ishlatiladi.
