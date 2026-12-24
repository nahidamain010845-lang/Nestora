import { createClient } from '@supabase/supabase-js';

// The browser may use a publishable (anon) key. Never put a service_role key here.
const url = import.meta.env.VITE_SUPABASE_URL || 'https://qfbtqesrgshontfaawtw.supabase.co';
const key = import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_cBw6Ad_O3sTUomscWHT4GA_5rT9wHWt';
export const supabase = url && key ? createClient(url, key) : null;
