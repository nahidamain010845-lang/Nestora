# Nestora

A responsive smart home dashboard based on the supplied Nestora reference screens. Includes Home, Devices, Sensors, Smart scenes, and Energy usage. Device switches, scene switches, device search, and the energy range selector are interactive; sample readings are local demo data.

## Run in VS Code

1. Install Node.js 20 or later.
2. Open this folder in VS Code and run `npm install`.
3. Run `npm run dev` and open the local address printed by Vite.

## Supabase

A connected Supabase project was not selected for this smart home app. Copy `.env.example` to `.env.local` and add the project's URL and publishable key from Supabase Project Settings → API. Never use a service-role key in browser code. Run the SQL in `supabase/migrations/202612240001_nestora_schema.sql` in the SQL Editor of the intended project. The included dashboard uses local sample data until Supabase queries are wired to your chosen project.

## GitHub Desktop

This folder can be added in GitHub Desktop using **File → Add local repository**. If it is not a repository yet, choose **Create a repository** and select this folder. Then publish it to GitHub from Desktop.
