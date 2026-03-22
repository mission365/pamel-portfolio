import { supabaseAdmin, PortfolioRecord } from './supabase';

export async function getPortfolioContent(): Promise<PortfolioRecord[]> {
  try {
    const client = supabaseAdmin();

    const { data, error } = await client
      .from('portfolio_content')
      .select('*')
      .order('section', { ascending: true })
      .order('sort_order', { ascending: true });

    if (error) {
      console.log('Supabase getPortfolioContent error message:', error.message);
      console.log('Supabase getPortfolioContent error details:', error.details);
      console.log('Supabase getPortfolioContent error hint:', error.hint);
      console.log('Supabase getPortfolioContent error code:', error.code);
      return [];
    }

    return Array.isArray(data) ? (data as PortfolioRecord[]) : [];
  } catch (err) {
    if (err instanceof Error) {
      console.log('getPortfolioContent exception:', err.message);
      console.log(err.stack);
    } else {
      console.log('getPortfolioContent unknown exception:', JSON.stringify(err));
    }

    return [];
  }
}