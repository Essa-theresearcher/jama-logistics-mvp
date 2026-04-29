# Jama Logistics MVP

Mobile-first logistics dashboard for Jama (Lusaka, Zambia) built with React + Tailwind + Supabase.

## Run locally

1. Install dependencies:
   - `npm install`
2. Add env vars:
   - copy `.env.example` to `.env`
   - set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`
3. Start app:
   - `npm run dev`

## Supabase setup

1. Create a Supabase project.
2. Run `supabase/schema.sql` in SQL Editor.
3. Run `supabase/seed.sql` for demo data.
4. In Authentication, create Jama's email/password user.

## Included pages

- Login
- Dashboard
- Loads + Load Detail + New Load form
- Transactions + New Transaction form
- Drivers + New Driver form
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh
