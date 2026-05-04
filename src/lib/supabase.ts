import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://hofehxzukldxdewgntof.supabase.co';
// Using the secret key to bypass RLS for now
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseKey);
