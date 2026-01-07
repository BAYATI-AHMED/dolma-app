import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import { ArrowRight, ArrowLeft, Lock } from 'lucide-react';

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ plan?: string }>;
};

export default async function CheckoutPage(props: Props) {
  const { locale } = await props.params;
  const { plan } = await props.searchParams; // قراءة الخطة من الرابط

  const t = await getTranslations({ locale, namespace: 'Checkout' });
  const tPlans = await getTranslations({ locale, namespace: 'Pricing' });

  // تحديد تفاصيل الخطة بناءً على الرابط
  const isPremium = plan === 'premium';
  const price = isPremium ? 19 : 9;
  const planName = isPremium ? tPlans('plan2.name') : tPlans('plan1.name');
  
  // تحديد اتجاه السهم حسب اللغة
  const ArrowIcon = locale === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <div className="min-h-screen bg-[#FDF8F5] flex items-center justify-center p-4">
      <div className="bg-white max-w-4xl w-full rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row">
        
        {/* القسم الأيسر: ملخص الطلب */}
        <div className="bg-stone-900 text-white p-8 md:w-1/3 flex flex-col justify-between">
          <div>
            <Link href="/" className="text-stone-400 hover:text-white flex items-center gap-2 text-sm mb-8 transition-colors">
              <ArrowIcon size={16} /> {t('back')}
            </Link>
            <h2 className="text-xl font-bold mb-6 text-stone-200">{t('summary')}</h2>
            
            <div className="border-b border-stone-700 pb-4 mb-4">
              <div className="text-stone-400 text-sm mb-1">Product</div>
              <div className="font-medium">{planName}</div>
            </div>
            
            <div className="flex justify-between items-center text-lg font-bold">
              <span>{t('total')}</span>
              <span>${price}</span>
            </div>
          </div>

          <div className="mt-8 text-xs text-stone-500 flex items-center gap-2">
            <Lock size={12} /> Secure 256-bit SSL Encrypted
          </div>
        </div>

        {/* القسم الأيمن: نموذج الدفع */}
        <div className="p-8 md:w-2/3">
          <h1 className="text-2xl font-bold text-red-900 mb-6">{t('title')}</h1>
          
          <form className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">
                {t('emailLabel')}
              </label>
              <input 
                type="email" 
                placeholder={t('emailPlaceholder')}
                className="w-full p-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-red-800 focus:border-red-800 outline-none transition-all"
                required 
              />
            </div>

            {/* هنا سنضع عنصر Stripe لاحقاً */}
            <div className="p-4 bg-stone-50 border border-stone-200 rounded-lg text-center text-stone-500 text-sm">
              (Payment Gateway Component will go here)
            </div>

            <button type="button" className="w-full bg-red-800 text-white py-4 rounded-xl font-bold hover:bg-red-900 transition-all flex justify-center items-center gap-2">
              {t('payBtn')}
              <Lock size={18} />
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}