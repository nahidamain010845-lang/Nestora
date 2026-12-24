# Nestora

Responsive smart home dashboard based on the supplied Nestora screens. The app has separate Home, Devices, Sensors, Scenes, Energy, Login, and Settings views. Users can search devices, toggle device and routine states, change temperature units and theme, and manage an email/password account.

## Run in VS Code

1. Install Node.js 20 or later.
2. Open this folder in VS Code and run `npm install`.
3. Run `npm run dev` and open the local address printed by Vite.

## Supabase

Nestora is connected to the `qfbtqesrgshontfaawtw` project using its public publishable key. Authenticated users get their own devices and scenes, protected by the database's existing Row Level Security policies. On a new account, the app saves starter devices and routines to that user's account. Without signing in, the dashboard stays in demo mode.

Email sign-up confirmation and password reset use the current site as the return address. In Supabase **Authentication → URL Configuration**, allow `https://nahidamain010845-lang.github.io/Nestora/` as a redirect URL. Never put a service-role key in browser code.

Device and routine states are stored in Supabase. Sensor and energy charts currently show demo readings because no physical hub or meter is connected to this project yet.

## GitHub Pages

Pushing to `master` builds and publishes the site through the workflow in `.github/workflows/deploy.yml`.
