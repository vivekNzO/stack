# Manual Steps — What You Need to Do

This document lists everything you need to do **yourself** (env, deploy, AdSense, content) and the **process** for each.

---

## 1. Environment variables

**What:** Set up `.env` from `.env.example`.

**Process:**

1. Copy the example file:
   ```bash
   cp .env.example .env
   ```
2. Open `.env` and set:

   | Variable | Required | Description |
   |----------|----------|-------------|
   | `DATABASE_URL` | Yes | PostgreSQL connection string (e.g. from [Supabase](https://supabase.com) or [Neon](https://neon.tech)) |
   | `AUTH_SECRET` | Yes | Random string for NextAuth. Generate with: `npx auth secret` |
   | `ADMIN_PASSWORD` | Yes | Password for admin sign-in (Credentials provider) |
   | `GOOGLE_CLIENT_ID` | For Saved Jobs | From [Google Cloud Console](https://console.cloud.google.com/) → APIs & Services → Credentials → OAuth 2.0 Client ID (Web) |
   | `GOOGLE_CLIENT_SECRET` | For Saved Jobs | Same place as above |
   | `GITHUB_ID` | For Saved Jobs | From [GitHub](https://github.com/settings/developers) → OAuth Apps → New, set callback: `https://yourdomain.com/api/auth/callback/github` |
   | `GITHUB_SECRET` | For Saved Jobs | Same place as above |
   | `NEXT_PUBLIC_SITE_URL` | Recommended | Your live URL, e.g. `https://yoursite.com` (used for sitemap, RSS, Open Graph) |
   | `ADS_TXT_LINE` | For AdSense | Your ads.txt line from AdSense after approval (see section 4) |

3. Restart the dev server after changing `.env`.

---

## 2. Database setup

**What:** Create the database and run migrations.

**Process:**

1. Create a PostgreSQL database (Supabase, Neon, or local).
2. Put its URL in `.env` as `DATABASE_URL`.
3. Run:
   ```bash
   npx prisma generate
   npm run db:push
   npm run db:seed
   ```
   (Run `npx prisma generate` whenever the Prisma schema changes so the client types are updated.)
4. Optional: open Prisma Studio to add more jobs: `npm run db:studio`.

---

## 3. Deploy to Vercel

**What:** Deploy the app to production.

**Process:**

1. Push your code to GitHub (or another Git provider).
2. Go to [Vercel](https://vercel.com) → Add New Project → Import your repo.
3. Set **Framework Preset** to Next.js.
4. In **Environment Variables**, add the same variables as in `.env` (see section 1). Do **not** commit `.env`; set them in Vercel’s dashboard.
5. Deploy. Vercel will build and give you a URL.
6. For Google/GitHub OAuth, set the callback URLs to:
   - Google: `https://your-vercel-url.vercel.app/api/auth/callback/google`
   - GitHub: `https://your-vercel-url.vercel.app/api/auth/callback/github`
   (Replace with your real domain when you add one.)

---

## 4. Google AdSense (when ready)

**What:** Replace ad placeholders with real ads and get paid.

**Process:**

1. **Before applying**
   - Add at least 15–20 real job listings.
   - Have Privacy, About, and Contact pages (already in the app).
   - Make the site live and get a bit of traffic.

2. **Apply**
   - Go to [google.com/adsense](https://www.google.com/adsense).
   - Sign up and add your site URL.
   - Verify ownership (meta tag in `<head>` or DNS record — follow AdSense instructions).

3. **After approval**
   - In AdSense: create ad units (e.g. Display → By ad unit).
   - Get your **publisher ID** (e.g. `ca-pub-XXXXXXXXXXXXXXXX`) and **ad slot IDs** for each unit.
   - Add to `.env` (and Vercel env):
     - `NEXT_PUBLIC_ADSENSE_CLIENT_ID=ca-pub-XXXXXXXXXXXXXXXX`
     - Optional: one slot ID per placement (from AdSense ad units):
       - `NEXT_PUBLIC_ADSENSE_SLOT_HEADER`
       - `NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR`
       - `NEXT_PUBLIC_ADSENSE_SLOT_IN_FEED`
   - The app already loads the AdSense script when `NEXT_PUBLIC_ADSENSE_CLIENT_ID` is set and renders real ad units in `AdSlot` when the matching slot env var is set. No code change needed—just set the env vars and create the ad units in AdSense.
   - Add your **ads.txt** line from AdSense to `.env` as `ADS_TXT_LINE`. The app serves `/ads.txt` from that variable.

4. **EU/UK visitors (GDPR)**  
   If you target EU/UK, use a consent tool (e.g. CookieYes, Cookiebot) and only load AdSense after consent. The current cookie banner is a simple “Accept”; for full compliance you may need a CMP that integrates with AdSense.

---

## 5. Contact email and content

**What:** Use real contact info and content.

**Process:**

1. **Contact page**  
   Edit `src/app/contact/page.tsx` and replace `hello@sakurastack.example.com` with your real email (or a contact form endpoint).

2. **Privacy policy**  
   Review `src/app/privacy/page.tsx` and adjust wording to match your data practices and jurisdiction.

3. **About page**  
   Edit `src/app/about/page.tsx` to describe your brand and how you curate jobs.

---

## 6. Optional: custom domain

**What:** Use your own domain (e.g. `jobboard.com`) instead of the Vercel default.

**Process:**

1. In Vercel: Project → Settings → Domains → Add your domain.
2. At your domain registrar, add the DNS records Vercel shows (usually A/CNAME).
3. After the domain is active, set `NEXT_PUBLIC_SITE_URL` to `https://yourdomain.com` and redeploy.
4. Update OAuth callback URLs in Google and GitHub to use the new domain.

---

## Quick checklist

- [ ] Copy `.env.example` to `.env` and fill required variables
- [ ] Run `npm run db:push` and `npm run db:seed`
- [ ] (Optional) Configure Google + GitHub OAuth for Saved Jobs
- [ ] Deploy to Vercel and set env vars there
- [ ] Update OAuth callback URLs to your live URL
- [ ] Replace contact email and review Privacy/About
- [ ] When ready: apply for AdSense, then add client ID and ad slots
- [ ] (Optional) Add custom domain and set `NEXT_PUBLIC_SITE_URL`
