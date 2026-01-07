import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
// تصحيح المسار: نرجع للخلف مرتين للوصول لمجلد components
import Pricing from '../components/Pricing'; 

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function Home(props: Props) {
  const { locale } = await props.params;

  // استدعاء ملفات الترجمة
  const t = await getTranslations({locale, namespace: 'Hero'});

  const otherLocale = locale === 'en' ? 'ar' : 'en';
  const langLabel = locale === 'en' ? 'العربية' : 'English';

  return (
    <div className="min-h-screen bg-[#FDF8F5] text-gray-800">
      {/* Navbar */}
      <nav className="max-w-7xl mx-auto p-6 flex justify-between items-center">
        <div className="text-2xl font-bold tracking-tighter text-red-900">
          Dolma<span className="text-green-700">.</span>
        </div>
        
        <Link 
          href={`/${otherLocale}`} 
          className="px-5 py-2 rounded-full border border-stone-300 hover:bg-white hover:border-red-800 hover:text-red-800 transition-all duration-300 font-medium text-sm"
        >
          {langLabel} 🌐
        </Link>
      </nav>

      {/* Hero Section */}
      <main className="flex flex-col items-center justify-center text-center mt-16 px-4">
        
        <span className="bg-red-100 text-red-800 px-4 py-1 rounded-full text-sm font-semibold mb-6 tracking-wide">
          {locale === 'en' ? 'Authentic Taste' : 'طعم عراقي أصيل'}
        </span>

        <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight max-w-4xl">
          {t('title')}
        </h1>

        <p className="text-xl text-stone-600 max-w-2xl mb-10 leading-relaxed">
          {t('subtitle')}
        </p>

        <div className="flex gap-4">
          <button className="bg-red-800 text-white px-8 py-4 rounded-xl text-lg font-bold hover:bg-red-900 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            {t('cta')}
          </button>
        </div>

        <div className="mt-20 w-full max-w-5xl h-64 bg-stone-200 rounded-t-3xl border-t-8 border-red-800/10 relative overflow-hidden flex items-center justify-center">
          <p className="text-stone-400 font-medium">
            (Image Placeholder: Delicious Dolma Plate)
          </p>
        </div>
        
      </main>

      {/* تمرير اللغة للمكون */}
      <Pricing locale={locale} />
    </div>
  );
}