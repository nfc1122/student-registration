# Student Registration — Vercel + Supabase

This version replaces the original PHP/MySQLi backend with Vercel Node.js Functions and Supabase PostgreSQL. The registration form still stores `roll_no`, `name`, and `class`; the search page looks up a student by roll number.

## Project files

- `index.html` — student registration form
- `search_student.html` — student search form and result display
- `api/students.js` — POST endpoint to insert a student
- `api/search-student.js` — GET endpoint to find a student by roll number
- `lib/supabase.js` — server-side Supabase client
- `supabase.sql` — database table creation script

## 1. Create the Supabase table

1. Open your Supabase project.
2. Select **SQL Editor**.
3. Create a new query.
4. Copy and run all SQL from `supabase.sql`.
5. Open **Table Editor** and confirm that the `student` table exists with `roll_no`, `name`, `class`, and `created_at` columns.

## 2. Upload this project to GitHub

Upload the contents of this folder (not the outer folder itself) to your GitHub repository. Make sure `api/`, `lib/`, `index.html`, `search_student.html`, and `package.json` are at the repository root. Do not upload a real `.env` file or any Supabase secret key.

## 3. Deploy on Vercel

1. In Vercel, choose **Add New → Project** and import this GitHub repository.
2. Vercel should detect the Node.js functions in the `api` folder. No framework preset is required; this is a static HTML site with serverless API functions.
3. Before deploying (or afterward in Project Settings → Environment Variables), add:
   - `SUPABASE_URL` = your Supabase Project URL
   - `SUPABASE_SECRET_KEY` = your Supabase secret key (server-side only)
4. Apply the variables to Development, Preview, and Production as needed.
5. Deploy. If you added variables after deployment, redeploy the project.

## 4. Test the site

- Open the Vercel deployment URL. Submit a student using the registration form.
- Open `/search_student.html`, enter that roll number, and search.
- Confirm the record also appears in Supabase **Table Editor → student**.

## Important security warning

This is a simple teaching/demo project. Its API endpoints are publicly callable, and the search endpoint returns student data to anyone who knows a roll number. The server-side Supabase secret key bypasses Row Level Security, so never put it in HTML, browser JavaScript, or GitHub. Before using real student records, add user authentication, authorization, rate limiting, and access rules so only authorized staff can register and view students. Do not store sensitive student information in this public demo.

## Notes

- The original `aslam.php` and `search_student.php` files are no longer used. Do not link forms to those PHP files.
- The database uses PostgreSQL, not the local XAMPP MySQL/MariaDB database named `awais`.
- To move old XAMPP records, export the `student` table as CSV from phpMyAdmin and import it into the Supabase `student` table after creating the table.
