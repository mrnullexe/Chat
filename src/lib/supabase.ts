import { createClient } from '@supabase/supabase-js';

// CHAT is a React + Vite SPA, so it uses the browser Supabase client.
// NEXT_PUBLIC_* variables and @supabase/ssr are intended for Next.js SSR;
// Vite exposes client-side variables with the VITE_ prefix.
const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const key = (
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ??
  import.meta.env.VITE_SUPABASE_ANON_KEY
) as string | undefined;

export const supabase =
  url && key
    ? createClient(url, key, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true,
        },
      })
    : null;

export const backendReady = Boolean(supabase);
