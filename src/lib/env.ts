export const APP_URL = (process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000').replace(/\/$/, '');
export const APP_HOSTS = (process.env.NEXT_PUBLIC_APP_HOSTS ?? 'localhost')
  .split(',')
  .map((h) => h.trim().toLowerCase())
  .filter(Boolean);
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? '';
export const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? '';
export const MAX_SITES = 3;
