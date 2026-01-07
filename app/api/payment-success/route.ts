import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import { createClient } from '../../../lib/supabaseServer';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-01-27.acacia',
});

export async function GET(request: Request) {
  const requestUrl = new URL(request.url);
  const sessionId = requestUrl.searchParams.get('session_id');
  const origin = requestUrl.origin;

  if (!sessionId) {
    return NextResponse.redirect(`${origin}/en/dashboard?error=no_session`);
  }

  try {
    // 1. نتصل بـ Stripe لنتأكد: "هل هذه الفاتورة مدفوعة حقاً؟"
    const session = await stripe.checkout.sessions.retrieve(sessionId);

    if (session.payment_status === 'paid') {
      // 2. نأخذ بيانات المستخدم والخطة من الميتاداتا التي أرسلناها سابقاً
      const userId = session.metadata?.userId;
      const planType = session.metadata?.planType;

      if (userId && planType) {
        // 3. تحديث قاعدة بيانات Supabase (ترقية الخطة)
        const supabase = await createClient();
        
        await supabase
          .from('profiles')
          .update({ plan: planType })
          .eq('id', userId);
      }
    }

    // 4. مبروك! نرسل العميل للداشبورد ليجد القفل مفتوحاً
    return NextResponse.redirect(`${origin}/en/dashboard?payment=success`);

  } catch (error) {
    console.error('Payment verification failed:', error);
    return NextResponse.redirect(`${origin}/en/dashboard?error=verification_failed`);
  }
}