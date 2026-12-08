-- Run this script in Supabase Dashboard > SQL Editor.
CREATE TABLE IF NOT EXISTS public.student (
  roll_no INTEGER PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  class INTEGER NOT NULL CHECK (class > 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- The API uses the Supabase secret key on the server. Secret keys bypass RLS.
-- Do not expose this key in browser code or commit it to GitHub.
ALTER TABLE public.student ENABLE ROW LEVEL SECURITY;
