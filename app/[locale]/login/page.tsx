'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';
// تأكد أن المسار صحيح: نرجع 3 خطوات للوراء للوصول للمجلد الرئيسي
import { supabase } from '../../../lib/supabase'; 

export default function LoginPage() {
  const t = useTranslations('Auth');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSent(false);

    // 1. طباعة للتأكد من بدء العملية
    console.log("🚀 Starting login process for:", email);

    // التحقق من أن الكلاينت يعمل
    if (!supabase) {
      console.error("❌ Supabase client is not initialized!");
      setError("System Error: Supabase client missing.");
      setLoading(false);
      return;
    }

    try {
      // 2. محاولة الإرسال
      const { data, error } = await supabase.auth.signInWithOtp({
        email: email,
        options: {
          // هذا الرابط هو الذي سيعود إليه المستخدم
          // window.location.origin يعطينا http://localhost:3000 تلقائياً
          emailRedirectTo: `${window.location.origin}/auth/callback`,
        },
      });

      // 3. التحقق من النتيجة
      if (error) {
        console.error("❌ Supabase Error:", error); // انسخ لي هذا الخطأ إذا ظهر
        
        // تحسين رسالة الخطأ للمستخدم
        if (error.message.includes("rate limit")) {
          setError("Too many requests. Please wait a minute.");
        } else {
          setError(error.message);
        }
      } else {
        console.log("✅ Success! Email sent.", data);
        setSent(true);
      }
    } catch (err) {
      console.error("💥 Unexpected Error:", err);
      setError("An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FDF8F5] p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-stone-100">
        
        <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-red-900 mb-2">Dolma.</h1>
            <h2 className="text-xl text-stone-600">{t('title')}</h2>
        </div>

        {sent ? (
          <div className="bg-green-50 text-green-800 p-6 rounded-xl text-center border border-green-200 animate-in fade-in zoom-in duration-300">
            <div className="text-5xl mb-4">📩</div>
            <h3 className="font-bold mb-2 text-lg">Email Sent!</h3>
            <p className="text-sm opacity-90 mb-4">{t('sent')}</p>
            <button 
              onClick={() => setSent(false)} 
              className="text-xs text-green-700 underline hover:text-green-900"
            >
              Try another email
            </button>
          </div>
        ) : (
          <form onSubmit={handleLogin} className="space-y-6">
            
            {/* منطقة عرض الأخطاء */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg text-sm flex items-start gap-2 animate-pulse">
                <span>⚠️</span>
                <span>{error}</span>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">
                {t('emailLabel')}
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t('emailPlaceholder')}
                className="w-full p-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-red-800 focus:border-red-800 outline-none transition-all"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-red-800 text-white py-3 rounded-xl font-bold hover:bg-red-900 transition-all disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center gap-2"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>{t('loading')}</span>
                </>
              ) : (
                t('btn')
              )}
            </button>

            <p className="text-xs text-center text-stone-400 leading-relaxed px-4">
              {t('note')}
            </p>
          </form>
        )}
      </div>
    </div>
  );
}