# Job Board Website — Comprehensive Project Plan

A thorough plan for building a manually-curated job board with beautiful UI, advanced filtering, ad monetization, and scalable architecture.

---

## Table of Contents
1. [Project Overview](#1-project-overview)
2. [Job Data Model & Fields](#2-job-data-model--fields)
3. [Tech Stack Recommendation](#3-tech-stack-recommendation)
4. [System Design & Architecture](#4-system-design--architecture)
5. [Ad Monetization Strategy](#5-ad-monetization-strategy)
6. [UI/UX Design Guidelines](#6-uiux-design-guidelines)
7. [Implementation Phases](#7-implementation-phases)
8. [Scaling Roadmap](#8-scaling-roadmap)
9. [Revisions & Improvement Notes](#9-revisions--improvement-notes)

---

## 1. Project Overview

### Core Requirements
- **Manual content management** — You add all jobs yourself (no third-party APIs)
- **Rich job data** — Name, experience, link, location, package, etc.
- **Beautiful, elegant UI** — Premium feel, easy to browse
- **Advanced filtering** — Location, salary, experience, profile, work type, etc.
- **Ad revenue** — Integrate ads for monetization
- **Scalability** — Built for growth from day one

### Auth Model
- **Public pages** (homepage, job listing, job detail) — **No login required**. Anyone can browse, filter, and apply.
- **Saved Jobs** — Optional sign-in (e.g. Google, GitHub) lets users save job postings. A "Saved" page shows their bookmarks. Sign-in is always voluntary.
- **Admin** — Auth protects the admin panel where you add/edit jobs. Use a separate admin role or credentials so job seekers can't access it.

---

## 2. Job Data Model & Fields

Based on Schema.org JobPosting and industry standards, here are the recommended fields for each job listing:

### Essential Fields (Required)
| Field | Type | Description |
|-------|------|-------------|
| `id` | UUID | Unique identifier |
| `title` | string | Job title |
| `company` | string | Company/organization name |
| `applyUrl` | string | Link to apply (external or internal) |
| `description` | text | Full job description |
| `location` | string | City, region, or "Remote" |
| `locationType` | enum | `remote`, `hybrid`, `onsite` |
| `experienceMin` | number | Minimum years of experience |
| `experienceMax` | number | Optional max years |
| `employmentType` | enum | `full-time`, `part-time`, `contract`, `internship`, `temporary` |
| `postedAt` | datetime | When the job was posted |
| `validThrough` | datetime | Expiry date (optional) |
| `status` | enum | `active`, `expired`, `draft` |

### Compensation Fields
| Field | Type | Description |
|-------|------|-------------|
| `salaryMin` | number | Min salary (optional) |
| `salaryMax` | number | Max salary (optional) |
| `salaryCurrency` | string | ISO 4217 (e.g., USD, INR) |
| `salaryDisplay` | string | "₹10L–15L", "Not disclosed", etc. |
| `showSalary` | boolean | Whether to display salary publicly |

### Extended Fields (Optional but Recommended)
| Field | Type | Description |
|-------|------|-------------|
| `profile` | string | Role profile (e.g., "Frontend", "Backend", "Full Stack") |
| `industry` | string | Industry (e.g., "Fintech", "SaaS") |
| `skills` | string[] | Required skills |
| `education` | string | Education requirements |
| `benefits` | text | Benefits offered |
| `companyLogo` | url | Company logo URL |
| `featureImage` | url | Hero/banner image for job card & detail page (e.g. office, team, role imagery) |
| `companyWebsite` | url | Company website |
| `tags` | string[] | Searchable tags |
| `slug` | string | URL-friendly identifier (e.g., `senior-fe-acme-corp`) for SEO |
| `sourceUrl` | url | Original listing URL (useful for "View original" link when manually curating) |

### Filter-Ready Fields
Ensure these are indexed for fast filtering:
- `location` (normalized)
- `locationType`
- `experienceMin` / `experienceMax`
- `salaryMin` / `salaryMax`
- `employmentType`
- `profile` (role category)
- `industry`
- `postedAt` (for "recent" sorting)

---

## 3. Tech Stack Recommendation

### Recommended Stack (Production-Ready & Scalable)

| Layer | Technology | Rationale |
|-------|------------|-----------|
| **Framework** | Next.js 15 (App Router) | SSR/SSG, great DX, Vercel-optimized |
| **Language** | TypeScript | Type safety, fewer bugs at scale |
| **Styling** | Tailwind CSS + shadcn/ui | Fast, consistent, accessible components |
| **Database** | PostgreSQL (Supabase or Neon) | Relational, full-text search, JSON support |
| **ORM** | Prisma | Type-safe, migrations, great DX |
| **Auth** | NextAuth.js or Clerk | Admin panel + optional user auth (Google/GitHub) for saved jobs |
| **Storage** | Vercel Blob or Supabase Storage | Logos, feature images |
| **Hosting** | Vercel | Zero-config Next.js, edge, auto-scaling |
| **Validation** | Zod | Schema validation for forms & API |

### Why This Stack?
- **Next.js**: SEO-friendly (critical for job boards), fast, scales well
- **PostgreSQL**: Full-text search, geospatial (future), proven at scale
- **Prisma**: Clean schema, easy migrations, type generation
- **Vercel**: Handles traffic spikes, global CDN, serverless

### Alternative Considerations
- **MongoDB** — If you prefer document model; good for flexible schema
- **PlanetScale** — MySQL-compatible, branching, good for teams
- **Drizzle** — Lighter ORM alternative to Prisma

---

## 4. System Design & Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         CDN / Edge (Vercel)                       │
└─────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────┐
│                    Next.js App (Server + Client)                  │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐  │
│  │ Public Pages │ │ Saved Jobs   │ │ Admin Panel  │ │ API/Actions  │  │
│  │ (Jobs, List) │ │ (auth opt.)  │ │ (CRUD Jobs)  │ │ Filter, Save │  │
│  └──────────────┘ └──────────────┘ └──────────────┘ └──────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                                    │
                    ┌───────────────┼───────────────┐
                    ▼               ▼               ▼
            ┌──────────────┐ ┌──────────────┐ ┌──────────────┐
            │  PostgreSQL  │ │  Redis       │ │  Blob Store  │
            │  (Primary)   │ │  (Cache)     │ │  (Logos)     │
            └──────────────┘ └──────────────┘ └──────────────┘
```

### Database Schema (Core)

```sql
-- Jobs table
CREATE TABLE jobs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  company VARCHAR(255) NOT NULL,
  apply_url TEXT NOT NULL,
  description TEXT NOT NULL,
  location VARCHAR(255),
  location_type VARCHAR(50),  -- remote, hybrid, onsite
  experience_min INT,
  experience_max INT,
  employment_type VARCHAR(50),
  salary_min DECIMAL,
  salary_max DECIMAL,
  salary_currency VARCHAR(3),
  salary_display VARCHAR(100),
  show_salary BOOLEAN DEFAULT true,
  profile VARCHAR(100),       -- Frontend, Backend, etc.
  industry VARCHAR(100),
  skills TEXT[],              -- or JSONB
  education TEXT,
  benefits TEXT,
  company_logo TEXT,
  feature_image TEXT,    -- Hero/banner for job card & detail page
  company_website TEXT,
  tags TEXT[],
  slug VARCHAR(255) UNIQUE,     -- SEO-friendly URL (e.g., senior-fe-acme-corp)
  source_url TEXT,              -- Original listing URL for "View original"
  status VARCHAR(20) DEFAULT 'active',
  posted_at TIMESTAMPTZ DEFAULT NOW(),
  valid_through TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for filtering & search
CREATE INDEX idx_jobs_status ON jobs(status);
CREATE INDEX idx_jobs_location ON jobs(location);
CREATE INDEX idx_jobs_location_type ON jobs(location_type);
CREATE INDEX idx_jobs_experience ON jobs(experience_min, experience_max);
CREATE INDEX idx_jobs_salary ON jobs(salary_min, salary_max);
CREATE INDEX idx_jobs_employment_type ON jobs(employment_type);
CREATE INDEX idx_jobs_profile ON jobs(profile);
CREATE INDEX idx_jobs_posted_at ON jobs(posted_at DESC);
CREATE INDEX idx_jobs_fulltext ON jobs USING GIN(to_tsvector('english', title || ' ' || company || ' ' || COALESCE(description, '')));
CREATE INDEX idx_jobs_slug ON jobs(slug);
CREATE INDEX idx_jobs_status_posted ON jobs(status, posted_at DESC);  -- Composite for common filtered queries

-- Users (NextAuth adapter; minimal fields if using Prisma adapter)
-- id, email, name, image, emailVerified, etc.

-- Saved jobs: user ↔ job many-to-many
CREATE TABLE saved_jobs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id VARCHAR(255) NOT NULL,  -- NextAuth user id
  job_id UUID NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, job_id)
);
CREATE INDEX idx_saved_jobs_user ON saved_jobs(user_id);
CREATE INDEX idx_saved_jobs_job ON saved_jobs(job_id);
```

### Caching Strategy
- **List pages**: Cache for 5–15 minutes (stale-while-revalidate)
- **Job detail**: Cache per job, invalidate on update
- **Filters**: Use query params; cache filtered results
- **Redis** (optional): For hot queries when traffic grows

### Search Strategy
1. **Phase 1**: PostgreSQL `ILIKE` / `to_tsvector` full-text search
2. **Phase 2**: Add **Meilisearch** or **Typesense** for typo tolerance, facets
3. **Phase 3**: Consider **Algolia** for advanced search (paid)

---

## 5. Ad Monetization Strategy

### Primary: Google AdSense

**How it works:**
- You place ad code snippets on your site
- Google serves relevant ads via real-time auction
- You earn per click (CPC) or per thousand impressions (CPM)
- Payment when balance reaches ~$100 (varies by region)

**Approval requirements:**
- Original, valuable content
- Sufficient pages (10–15+ recommended)
- Privacy policy, about page, contact
- No policy violations (adult, violence, etc.)
- Site must be live and receiving traffic

**Integration steps:**
1. Sign up at [google.com/adsense](https://www.google.com/adsense)
2. Add your domain and verify ownership (meta tag or DNS)
3. Add `ads.txt` at root — required for transparent ad inventory; AdSense provides your line
4. Add AdSense script to `_document` or layout
5. Place ad units in strategic locations (see below)

**EU/UK/Switzerland (GDPR):** If you have visitors from these regions, use a Google-certified **Consent Management Platform (CMP)** with IAB TCF v2.3 before loading AdSense. Options: CookieYes, OneTrust, Cookiebot. Without it, ads may default to "Limited Ads" (lower revenue). TCF v2.3 mandatory by Feb 2026.

### Ad Placement Best Practices

| Location | Format | Size | Notes |
|----------|--------|------|-------|
| **Header (below nav)** | Leaderboard | 970×250, 728×90 | High visibility, don't overwhelm |
| **Sidebar (desktop)** | Skyscraper / Rectangle | 300×250, 336×280 | Sticky sidebar performs well |
| **Between job cards** | Medium Rectangle | 300×250 | Every 5–7 job listings |
| **Footer** | Leaderboard | 728×90 | Low intrusion |
| **Mobile sticky bottom** | Banner | 320×50 | After user scrolls |

**Responsive approach:**
- Use `data-ad-format="auto"` for responsive units
- Or serve different sizes: 970×250 desktop, 320×50 mobile

### Revenue Expectations
- **CPM**: $1–5+ depending on niche, geography, traffic quality
- **CPC**: $0.50–3+ for job/career vertical
- Job boards often have higher CPM due to commercial intent

### Additional Monetization (Future)
- **Sponsored listings** — Companies pay to feature jobs
- **Premium placements** — "Featured" badge for a fee
- **Affiliate links** — Resume builders, interview prep courses
- **Newsletter sponsors** — If you add email digests

---

## 6. UI/UX Design Guidelines

### UI Theme *(reference: assets/ visuals — Eras, Saper, Jobbbly)*

| Element | Theme |
|---------|-------|
| **Background** | Light grey / off-white, plenty of white space |
| **Text** | Dark charcoal headings, medium grey body |
| **Primary accent** | Bright green or teal — buttons, CTAs, icons, links |
| **Secondary** | Soft pink, orange, or yellow for highlights (optional) |
| **Cards** | White, subtle border or shadow, rounded corners |
| **Buttons** | Solid accent (primary); outlined accent (secondary) |
| **Typography** | Clean sans-serif, bold headlines, lighter body |
| **Icons** | Simple line-style, accent color |

**Overall**: clean, modern, friendly — light backgrounds, one strong accent, minimal clutter.

### Design Principles
- **Clean & spacious** — Don’t cram; let jobs breathe
- **Scannable** — Clear hierarchy: title → company → location → key details
- **Trust signals** — Company logos, "Posted X days ago"
- **Mobile-first** — Most job seekers browse on mobile

### Key Pages
1. **Homepage** — Hero, featured jobs, quick filters, search *(no auth)*
2. **Job listing** — Filters sidebar + grid/list of cards *(no auth)*
3. **Job detail** — Full description, apply CTA, related jobs, **Save** button *(no auth; save requires login)*
4. **Saved Jobs** (`/saved`) — User's bookmarked jobs *(auth required)*
5. **Admin** — Simple form to add/edit jobs *(auth protected — admin role only)*

### Saved Jobs UX
- **Header**: "Saved" link in nav — if logged in, goes to `/saved`; if not, opens sign-in modal or redirects with return URL
- **Job card & detail**: Bookmark/heart icon — outline when not saved, filled when saved. Guest click → "Sign in with Google to save jobs"
- **Saved page empty state**: "No saved jobs yet. Browse jobs and tap the bookmark to save."
- **Admin vs user**: Use a `role` field (admin/user) or separate credentials so job-seeker accounts cannot access `/admin`

### Filter UI
- **Location**: Dropdown or multi-select (city/region/remote)
- **Experience**: Slider or range (0–2, 2–5, 5–10, 10+)
- **Salary**: Range inputs or predefined bands
- **Profile**: Chips (Frontend, Backend, DevOps, etc.)
- **Employment type**: Checkboxes (Full-time, Part-time, etc.)
- **Posted date**: Last 24h, 7 days, 30 days

### State Design (Loading, Empty, Error)
- **Loading**: Skeleton cards for job list, skeleton for detail page
- **Empty state**: Friendly message when filters return no results ("No jobs match — try different filters")
- **Error state**: Graceful 404 for expired/removed jobs; retry for fetch failures
- **Pagination vs infinite scroll**: Pagination recommended for job boards (better for ads, bookmarking, accessibility)

### SEO & Discovery
- **Dynamic sitemap** (`/sitemap.xml`) — list all active job URLs; update on job add/expiry; submit to Google Search Console
- **RSS/Atom feed** (`/feed.xml`) — recent jobs; helps aggregators and Google's crawl latency
- **Open Graph & Twitter cards** — rich previews when jobs are shared
- **Canonical URLs** — use slug-based URLs (`/jobs/[slug]`) to avoid duplicate content

### Accessibility
- Semantic HTML, ARIA where needed
- Keyboard navigation
- Sufficient color contrast (WCAG AA)

---

## 7. Implementation Phases

### Phase 1: MVP (4–6 weeks)
- [ ] Next.js project setup with TypeScript
- [ ] PostgreSQL + Prisma schema (with slug, indexes)
- [ ] Admin auth (NextAuth)
- [ ] CRUD for jobs (admin panel) — slug auto-generation from title+company
- [ ] Public job listing page — filters: location type, experience range, employment type, profile
- [ ] Job detail page (slug-based routing)
- [ ] Basic meta tags + Open Graph for SEO
- [ ] Responsive UI (Tailwind + shadcn)
- [ ] Image optimization (Next.js `Image` for logos/feature images)
- [ ] Input validation (Zod) + sanitization for description (XSS prevention)
- [ ] Deploy to Vercel + env config

### Phase 2: Polish & Ads (2–3 weeks)
- [ ] **Saved Jobs** — User auth (NextAuth + Google/GitHub), `saved_jobs` table, save/unsave API
- [ ] Saved page (`/saved`) — List of saved jobs; prompt to sign in when unauthenticated
- [ ] Save button on job cards + detail page (heart/bookmark; shows "Sign in to save" if guest)
- [ ] Refine filters (location dropdown, salary range, profile chips)
- [ ] Full-text search (PostgreSQL)
- [ ] Schema.org JobPosting JSON-LD on detail pages
- [ ] Dynamic sitemap + RSS feed
- [ ] Google AdSense integration + ads.txt
- [ ] Ad placement components (header, sidebar, between cards)
- [ ] Cookie consent banner (if targeting EU/UK — use CMP)
- [ ] Privacy policy, about, contact pages
- [ ] Apply for AdSense (after 15+ jobs, some traffic)

### Phase 3: Growth (4+ weeks)
- [ ] Redis or edge caching
- [ ] Meilisearch/Typesense for better search
- [ ] Analytics (Vercel Analytics, GA4)
- [ ] Email alerts (optional)
- [ ] Sponsored/featured jobs (monetization)

### Phase 4: Scale
- [ ] CDN optimization
- [ ] Database read replicas (if needed)
- [ ] Rate limiting, bot protection
- [ ] A/B testing for ad placements

---

## 8. Scaling Roadmap

### Traffic Tiers

| Tier | Monthly Visitors | Actions |
|------|------------------|---------|
| **0–10K** | Low | Vercel + Postgres, no cache |
| **10K–100K** | Medium | Add Redis cache, optimize queries |
| **100K–1M** | High | Read replicas, Meilisearch, edge caching |
| **1M+** | Very high | Consider microservices, dedicated search |

### Performance Targets
- **LCP**: < 2.5s
- **FID**: < 100ms
- **CLS**: < 0.1
- **TTFB**: < 600ms

### Monitoring
- Vercel Analytics (speed, errors)
- Sentry (error tracking)
- Postgres connection pooling — Supabase/Neon include built-in pooling; PgBouncer only if self-hosting

### Security Checklist
- **Rate limiting** on admin + public API (e.g., Upstash Rate Limit, Vercel Edge)
- **URL validation** — ensure `apply_url` and `source_url` are valid, non-malicious (allowlist schemes: https, http)
- **Sanitize** job description on save (strip scripts, dangerous HTML) — use a library like DOMPurify or restrict to Markdown
- **Database backups** — enable automatic backups (Supabase/Neon offer this)

---

## 9. Revisions & Improvement Notes

Improvements incorporated from plan review:

| Area | Change |
|------|--------|
| **Data model** | Added `slug` for SEO URLs, `sourceUrl` for curation |
| **Tech stack** | Explicit storage (Vercel Blob/Supabase), Zod for validation |
| **Schema** | Composite index `(status, posted_at)`; slug index |
| **Ads** | ads.txt, GDPR/CMP for EU visitors |
| **SEO** | Dynamic sitemap, RSS feed, OG/Twitter cards |
| **UI** | Loading/empty/error states, pagination vs infinite scroll |
| **Security** | Rate limiting, URL validation, XSS sanitization, backups |
| **Phase 1** | More specific tasks: slug routing, image optimization, validation |
| **Typo** | Meilisense → Meilisearch |
| **Saved Jobs** | Optional user auth, `saved_jobs` table, `/saved` page, save button on cards |

**Future considerations:**
- Normalize `companies` table if same employer posts repeatedly
- Consider `applicationDeadline` if different from `validThrough`
- Dark mode toggle
- Share buttons (LinkedIn, Twitter) on job detail

---

## Quick Start Checklist

1. **Setup**
   - Create Next.js 15 project
   - Add Prisma, connect PostgreSQL (Supabase/Neon)
   - Define Job model, run migrations

2. **Admin**
   - Add NextAuth with credentials or Google
   - Build job form (all fields from data model)
   - List/edit/delete jobs

3. **Saved Jobs (Phase 2)**
   - NextAuth with Google/GitHub for job seekers
   - `saved_jobs` table + save/unsave API
   - `/saved` page + save button on cards

4. **Public**
   - Job listing with filters
   - Job detail page (slug-based URL)
   - SEO (meta, JSON-LD, sitemap, RSS)

5. **Ads**
   - Create AdSense account
   - Add policy pages
   - Integrate ad components
   - Apply and wait for approval

6. **Launch**
   - Add 15–20 real jobs
   - Deploy to production
   - Submit to AdSense

---

## Summary

| Aspect | Recommendation |
|--------|----------------|
| **Tech** | Next.js 15, TypeScript, PostgreSQL, Prisma, Tailwind, shadcn |
| **Hosting** | Vercel |
| **Ads** | Google AdSense (primary) |
| **Scale** | Start simple; add cache + search as traffic grows |
| **Data** | Manual entry via admin; rich schema for filtering |
| **Saved** | Optional login (Google/GitHub) to save jobs; `/saved` page for bookmarks |

This plan gives you a clear path from zero to a scalable, revenue-generating job board. Start with Phase 1, ship quickly, then iterate based on real usage.
