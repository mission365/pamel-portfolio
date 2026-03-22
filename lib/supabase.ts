import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

export const supabaseBrowser = () => createClient(supabaseUrl, supabaseAnonKey);
export const supabaseAdmin = () => createClient(supabaseUrl, serviceRoleKey);

export type PortfolioSection =
  | 'hero'
  | 'about'
  | 'education'
  | 'experience'
  | 'leadership'
  | 'skills'
  | 'languages'
  | 'certifications'
  | 'contact';

export type PortfolioRecord = {
  id?: string;
  section: PortfolioSection;
  title: string;
  subtitle?: string | null;
  description?: string | null;
  start_date?: string | null;
  end_date?: string | null;
  sort_order: number;
  is_featured?: boolean;
  metadata?: Record<string, unknown>;
};
