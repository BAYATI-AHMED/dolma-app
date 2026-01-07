import createNextIntlPlugin from 'next-intl/plugin';

// هنا حددنا مكان الملف بدقة لتجنب خطأ البحث
const withNextIntl = createNextIntlPlugin('./i18n.ts');

/** @type {import('next').NextConfig} */
const nextConfig = {};

export default withNextIntl(nextConfig);