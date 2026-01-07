import {getRequestConfig} from 'next-intl/server';

export default getRequestConfig(async ({requestLocale}) => {
  // 1. استقبال اللغة، وإذا لم توجد نستخدم الإنجليزية كافتراضي
  let locale = await requestLocale;

  if (!locale || !['en', 'ar'].includes(locale)) {
    locale = 'en';
  }

  try {
    // 2. محاولة استيراد الملف
    return {
      messages: (await import(`./messages/${locale}.json`)).default,
      locale: locale // إضافة اللغة للإعدادات للتأكيد
    };
  } catch (error) {
    // 3. في حالة الخطأ (الملف غير موجود)، نطبع رسالة واضحة في التيرمينال
    console.error(`❌ ERROR: Could not load translation file for locale: ${locale}`);
    console.error(`Please check if 'messages/${locale}.json' exists in the root folder.`);
    
    // نرجع رسائل فارغة كي لا يتوقف الموقع بالكامل
    return {
      messages: {},
      locale: locale
    };
  }
});