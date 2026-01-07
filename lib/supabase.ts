import { createBrowserClient } from '@supabase/ssr';

// نستخدم createBrowserClient بدلاً من createClient العادية
// لكي يتم حفظ الكود السري في الكوكيز وليس في LocalStorage
export const supabase = createBrowserClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);