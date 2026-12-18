# Abdlkarim Bassal – cloud-ready PWA

## Included
- Responsive public website for phone, tablet and desktop.
- Arabic, German and English interface.
- Official social links: YouTube, Instagram, TikTok, Facebook, Snapchat, Linktree.
- Supabase-backed shared posts (public read; admin-only insert/update/delete).
- Email/password admin login.
- Add, edit and delete posts from the dashboard.
- PWA install support.

## Required one-time setup (free tier)
This project cannot be connected to your private database until you create a Supabase project and provide its public project URL and publishable/anon key.

### 1. Create your Supabase project
1. Visit https://supabase.com and create a free account.
2. Create a new project. Choose a database password and save it somewhere safe.
3. Wait until the project is ready.
4. Open Project Settings -> API (or API Keys).
5. Copy the Project URL and the `anon` / publishable key. Never copy the `service_role` / secret key into this website.

### 2. Create the posts table and security rules
1. In Supabase open SQL Editor -> New query.
2. Open `supabase-setup.sql` from this package.
3. The SQL setup is already configured for `abdlkarim.bassal.91@gmail.com`. Create your Supabase Auth user with this exact email address.
4. Run the SQL script.

### 3. Create your admin login
1. In Supabase open Authentication -> Users -> Add user.
2. Create a user using the same email address used in the SQL policies.
3. Set a strong password. Confirm the user if the dashboard offers that option.
4. Keep this password private. It is not stored in the website files.

### 4. Connect this website to your project
1. Open `config.js`.
2. Replace `PASTE_YOUR_SUPABASE_PROJECT_URL_HERE` with your Project URL.
3. Replace `PASTE_YOUR_SUPABASE_PUBLISHABLE_OR_ANON_KEY_HERE` with your anon/publishable key.
4. Save the file.

The anon/publishable key is designed to be public in browser apps. Database Row Level Security (RLS) policies protect write operations. Do NOT put the `service_role` key in config.js.

### 5. Publish for free with GitHub Pages
1. Create/sign in to GitHub.
2. Create a public repository named `abdlkarim-bassal`.
3. Upload all files from this folder to the repository root.
4. In repository Settings -> Pages, choose Deploy from a branch, select `main` and `/ (root)`, then Save.
5. Wait for GitHub Pages to publish the HTTPS site.
6. On iPhone Safari: Share -> Add to Home Screen. On Android Chrome: menu -> Install app / Add to Home screen.

## Important
- Free-tier limits and provider terms can change; free hosting/database is not guaranteed forever.
- Public visitors can read published posts. Only the email configured in the SQL policies can write, edit or delete posts.
- Posts are shared across devices after Supabase is configured.
- This does not auto-publish to YouTube/TikTok/Instagram/Facebook. Those platforms require separate API access, permissions and sometimes review.
- No social media passwords are needed.
- Google Fonts are loaded from the internet; system fonts are used if unavailable.
