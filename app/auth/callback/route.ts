import { NextResponse } from 'next/server';
import { createClient } from '../../../lib/supabaseServer';

export async function GET(request: Request) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get('code');
  const origin = requestUrl.origin;

  // طباعة بداية العملية
  console.log("🟢 Callback started. Code exists?", !!code);

  if (code) {
    const supabase = await createClient();
    
    // عملية التبادل
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    
    if (!error) {
      console.log("✅ Login Successful! Redirecting to Dashboard...");
      // نجاح: توجيه للداشبورد
      return NextResponse.redirect(`${origin}/en/dashboard`);
    } else {
      // فشل: طباعة الخطأ
      console.error("🔴 Exchange Error:", error.message);
    }
  } else {
    console.error("🔴 No code found in URL");
  }

  // في حالة الفشل
  return NextResponse.redirect(`${origin}/en/login?error=auth_failed`);
}