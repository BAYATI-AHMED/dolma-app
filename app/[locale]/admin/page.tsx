import { getTranslations } from 'next-intl/server';
import { createClient } from '../../../lib/supabaseServer';
import { redirect } from 'next/navigation';
import { ShieldAlert, DollarSign, Users, ShoppingCart } from 'lucide-react';

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function AdminDashboard(props: Props) {
  const { locale } = await props.params;
  const t = await getTranslations({ locale, namespace: 'Dashboard' }); // نستخدم نفس الترجمة مؤقتاً

  const supabase = await createClient();
  
  // 1. التحقق: هل المستخدم الحالي أدمن؟
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect(`/${locale}/login`);

  const { data: currentUserProfile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single();

  // إذا لم يكن أدمن، نطرده للصفحة الرئيسية
  if (currentUserProfile?.role !== 'admin') {
    redirect(`/${locale}`);
  }

  // 2. جلب جميع البيانات (كل المستخدمين)
  const { data: allUsers } = await supabase
    .from('profiles')
    .select('*')
    .order('created_at', { ascending: false });

  // 3. حساب الإحصائيات
  const totalUsers = allUsers?.length || 0;
  const premiumUsers = allUsers?.filter(u => u.plan === 'premium').length || 0;
  const basicUsers = allUsers?.filter(u => u.plan === 'basic').length || 0;
  
  // حساب تقريبي للأرباح (19$ لكل بريميوم، 9$ لكل بيسك)
  const totalRevenue = (premiumUsers * 19) + (basicUsers * 9);

  return (
    <div className="min-h-screen bg-stone-100 p-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-stone-800 flex items-center gap-2">
            <ShieldAlert className="text-red-800" /> Admin Control
          </h1>
          <span className="bg-red-100 text-red-800 px-4 py-2 rounded-full font-bold text-sm">
            Admin Access Only
          </span>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-200">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-100 text-green-700 rounded-xl"><DollarSign /></div>
              <div>
                <p className="text-stone-500 text-sm">Total Revenue</p>
                <h3 className="text-3xl font-bold text-stone-800">${totalRevenue}</h3>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-200">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-100 text-blue-700 rounded-xl"><ShoppingCart /></div>
              <div>
                <p className="text-stone-500 text-sm">Total Sales</p>
                <h3 className="text-3xl font-bold text-stone-800">{premiumUsers + basicUsers}</h3>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-200">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-stone-100 text-stone-700 rounded-xl"><Users /></div>
              <div>
                <p className="text-stone-500 text-sm">Total Users</p>
                <h3 className="text-3xl font-bold text-stone-800">{totalUsers}</h3>
              </div>
            </div>
          </div>
        </div>

        {/* Users Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-stone-200 overflow-hidden">
          <div className="p-6 border-b border-stone-200">
            <h3 className="font-bold text-lg text-stone-800">Recent Customers</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-stone-50 text-stone-500 text-sm uppercase">
                <tr>
                  <th className="p-4">Email</th>
                  <th className="p-4">Plan</th>
                  <th className="p-4">Date Joined</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {allUsers?.map((user) => (
                  <tr key={user.id} className="hover:bg-stone-50 transition-colors">
                    <td className="p-4 font-medium text-stone-800">{user.email}</td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase
                        ${user.plan === 'premium' ? 'bg-yellow-100 text-yellow-800' : 
                          user.plan === 'basic' ? 'bg-blue-100 text-blue-800' : 'bg-stone-100 text-stone-500'}`}>
                        {user.plan}
                      </span>
                    </td>
                    <td className="p-4 text-stone-500 text-sm">
                      {new Date(user.created_at).toLocaleDateString()}
                    </td>
                    <td className="p-4">
                      {user.plan !== 'free' ? '✅ Paid' : '❌ Free'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}