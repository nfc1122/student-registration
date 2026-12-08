const { createClient } = require('@supabase/supabase-js');

let supabase;

function getSupabase() {
  const url = process.env.SUPABASE_URL;
  const secretKey = process.env.SUPABASE_SECRET_KEY;

  if (!url || !secretKey) {
    throw new Error('Supabase environment variables are missing. Set SUPABASE_URL and SUPABASE_SECRET_KEY in Vercel.');
  }

  if (!supabase) {
    supabase = createClient(url, secretKey, {
      auth: { persistSession: false, autoRefreshToken: false }
    });
  }

  return supabase;
}

module.exports = { getSupabase };
