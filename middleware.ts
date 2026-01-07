// import createMiddleware from 'next-intl/middleware';
 
// export default createMiddleware({
//   // اللغات المدعومة
//   locales: ['en', 'ar'],
 
//   // اللغة الافتراضية إذا لم نعرف لغة الزائر
//   defaultLocale: 'ar'
// });
 
// export const config = {
//   // هذا السطر يمنع تطبيق الميدل وير على ملفات النظام والصور
//   matcher: ['/', '/(ar|en)/:path*']
// };

import createMiddleware from 'next-intl/middleware';

export default createMiddleware({
  // A list of all locales that are supported
  locales: ['en', 'ar'],
  // Used when no locale matches
  defaultLocale: 'en'
});

export const config = {
  // هنا التغيير المهم: أضفنا |auth داخل القوس لتجاهله
  matcher: ['/((?!api|_next|.*\\..*|auth).*)']
};