import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import { createClient } from '../../../lib/supabaseServer'; 

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-01-27.acacia',
});

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const body = await request.json();
    const { plan } = body;

    let priceAmount = 0;
    let productName = '';

    if (plan === 'basic') {
      priceAmount = 900;
      productName = 'Basic Plan - PDF Recipe';
    } else if (plan === 'premium') {
      priceAmount = 1900;
      productName = 'Premium Plan - Video Masterclass';
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: productName,
            },
            unit_amount: priceAmount,
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      // 👇 هذا هو التغيير المهم: {CHECKOUT_SESSION_ID}
      success_url: `${request.headers.get('origin')}/api/payment-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${request.headers.get('origin')}/en/dashboard?payment=cancelled`,
      metadata: {
        userId: user.id,
        planType: plan, 
      },
      customer_email: user.email,
    });

    return NextResponse.json({ url: session.url });

  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}