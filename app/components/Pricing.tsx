'use client';

import { useTranslations } from 'next-intl';
import { Check } from 'lucide-react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Pricing() {
  const t = useTranslations('Pricing');
  const router = useRouter();
  const [loading, setLoading] = useState<string | null>(null); // 'basic' or 'premium' or null

  // دالة الشراء
  const handleCheckout = async (plan: 'basic' | 'premium') => {
    setLoading(plan);

    try {
      // 1. طلب رابط الدفع من السيرفر
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plan }),
      });

      const data = await response.json();

      // 2. التوجيه إلى صفحة Stripe
      if (data.url) {
        window.location.href = data.url;
      } else {
        // إذا فشل (غالباً لأن المستخدم غير مسجل دخول)، نرسله لصفحة الدخول
        console.error('Checkout error:', data.error);
        router.push('/en/login');
      }
    } catch (error) {
      console.error('Network error:', error);
    } finally {
      setLoading(null);
    }
  };

  return (
    <section id="pricing" className="py-20 bg-stone-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-red-900 mb-4">{t('title')}</h2>
          <p className="text-stone-600 max-w-2xl mx-auto">{t('subtitle')}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Plan 1: Basic */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-200 hover:shadow-xl transition-all relative overflow-hidden">
            <h3 className="text-2xl font-bold text-stone-800">{t('plan1.name')}</h3>
            <div className="my-4">
              <span className="text-4xl font-bold text-red-900">$9</span>
              <span className="text-stone-500">/ one-time</span>
            </div>
            <p className="text-stone-600 mb-8">{t('plan1.desc')}</p>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3 text-stone-700">
                <Check className="text-green-600" size={20} /> {t('plan1.feat1')}
              </li>
              <li className="flex items-center gap-3 text-stone-700">
                <Check className="text-green-600" size={20} /> {t('plan1.feat2')}
              </li>
            </ul>
            <button 
              onClick={() => handleCheckout('basic')}
              disabled={loading === 'basic'}
              className="w-full py-4 rounded-xl border-2 border-red-900 text-red-900 font-bold hover:bg-red-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading === 'basic' ? 'Processing...' : t('plan1.btn')}
            </button>
          </div>

          {/* Plan 2: Premium */}
          <div className="bg-red-900 p-8 rounded-2xl shadow-xl border border-red-900 text-white relative transform md:-translate-y-4">
            <div className="absolute top-4 right-4 bg-yellow-400 text-red-900 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              Best Value
            </div>
            <h3 className="text-2xl font-bold">{t('plan2.name')}</h3>
            <div className="my-4">
              <span className="text-4xl font-bold">$19</span>
              <span className="text-stone-300">/ one-time</span>
            </div>
            <p className="text-red-100 mb-8">{t('plan2.desc')}</p>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3">
                <div className="bg-white/20 p-1 rounded-full"><Check size={14} /></div>
                {t('plan2.feat1')}
              </li>
              <li className="flex items-center gap-3">
                <div className="bg-white/20 p-1 rounded-full"><Check size={14} /></div>
                {t('plan2.feat2')}
              </li>
              <li className="flex items-center gap-3">
                <div className="bg-white/20 p-1 rounded-full"><Check size={14} /></div>
                {t('plan2.feat3')}
              </li>
            </ul>
            <button 
              onClick={() => handleCheckout('premium')}
              disabled={loading === 'premium'}
              className="w-full py-4 rounded-xl bg-yellow-400 text-red-900 font-bold hover:bg-yellow-300 transition-colors shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading === 'premium' ? 'Processing...' : t('plan2.btn')}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}