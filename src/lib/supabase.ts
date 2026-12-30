import { createClient } from '@supabase/supabase-js';
import type { Database } from '../types/supabase';
import { createLocalClient } from './localSupabase';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const isLocalMode = !supabaseUrl || !supabaseAnonKey || supabaseUrl.includes('your-project') || supabaseUrl.includes('your_supabase');

export const supabase: any = isLocalMode
  ? createLocalClient()
  : createClient<Database>(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
      },
    });

export const testConnection = async () => {
  try {
    const { data, error } = await supabase.from('clients').select('id').limit(1);
    if (error || !data) {
      console.error('Erreur de connexion:', error);
      return false;
    }
    return true;
  } catch (error) {
    console.error('Erreur de connexion:', error);
    return false;
  }
};
