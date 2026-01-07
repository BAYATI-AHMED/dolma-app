import { getTranslations } from 'next-intl/server';
import { FileText, PlayCircle, Lock, Download, User } from 'lucide-react';
import { createClient } from '../../../lib/supabaseServer';
import { redirect } from 'next/navigation';

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function UserDashboard(props: Props) {
  const { locale } = await props.params;
  const t = await getTranslations({ locale, namespace: 'Dashboard' });

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect(`/${locale}/login`);
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('plan')
    .eq('id', user.id)
    .single();

  const userPlan = profile?.plan || 'free';

  const hasPdfAccess = userPlan === 'basic' || userPlan === 'premium';
  const hasVideoAccess = userPlan === 'premium';

  return (
    <div className="min-h-screen bg-stone-50">
      <header className="bg-white border-b border-stone-200 p-6">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-red-900">Dolma Dashboard</h1>
          <div className="flex items-center gap-3">
             <span className="text-sm text-stone-500 hidden md:block">{user.email}</span>
             <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-red-800 font-bold">
               <User size={20} />
             </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-6 mt-8">
        <div className="flex justify-between items-end mb-8">
            <div>
                <h2 className="text-3xl font-bold text-stone-800">{t('welcome')}</h2>
                <p className="text-stone-500 mt-2">Current Plan: <span className="font-bold text-red-800 uppercase">{userPlan}</span></p>
            </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          
          {/* PDF Card */}
          <div className={`rounded-2xl p-6 border flex flex-col items-start transition-all ${hasPdfAccess ? 'bg-white shadow-sm border-stone-200' : 'bg-stone-100 border-stone-200 opacity-75'}`}>
            <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center mb-4">
              {hasPdfAccess ? <FileText className="text-red-800 w-6 h-6" /> : <Lock className="text-stone-400 w-6 h-6" />}
            </div>
            <h3 className="text-xl font-bold text-stone-800 mb-2">{t('pdfTitle')}</h3>
            <p className="text-stone-500 mb-6 text-sm">The full ingredient list and step-by-step written guide.</p>
            
            {hasPdfAccess ? (
               <a href="/content/dolma-recipe.pdf" download target="_blank" className="mt-auto flex items-center gap-2 bg-stone-900 text-white px-5 py-3 rounded-lg hover:bg-black transition-colors w-full justify-center font-medium">
                 <Download size={18} /> {t('downloadBtn')}
               </a>
            ) : (
                <button disabled className="mt-auto flex items-center gap-2 bg-stone-300 text-stone-500 px-5 py-3 rounded-lg w-full justify-center font-medium cursor-not-allowed">
                 <Lock size={18} /> {t('locked')}
               </button>
            )}
          </div>

          {/* Video Card */}
          <div className={`rounded-2xl p-6 border flex flex-col items-start transition-all ${hasVideoAccess ? 'bg-white shadow-sm border-stone-200' : 'bg-stone-100 border-stone-200 opacity-75'}`}>
            <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center mb-4">
              {hasVideoAccess ? <PlayCircle className="text-green-700 w-6 h-6" /> : <Lock className="text-stone-400 w-6 h-6" />}
            </div>
            <h3 className="text-xl font-bold text-stone-800 mb-2">{t('videoTitle')}</h3>
            <p className="text-stone-500 mb-6 text-sm">45-minute 4K video showing the wrapping technique.</p>
            
            {hasVideoAccess ? (
              <a href="/content/dolma-recipe.mp4" target="_blank" className="mt-auto flex items-center gap-2 bg-green-700 text-white px-5 py-3 rounded-lg hover:bg-green-800 transition-colors w-full justify-center font-medium">
                <PlayCircle size={18} /> {t('watchBtn')}
              </a>
            ) : (
              <button disabled className="mt-auto flex items-center gap-2 bg-stone-300 text-stone-500 px-5 py-3 rounded-lg w-full justify-center font-medium cursor-not-allowed">
                <Lock size={18} /> {t('locked')}
              </button>
            )}
          </div>

        </div>
      </main>
    </div>
  );
}