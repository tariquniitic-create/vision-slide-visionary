## Goal
Turn the blog from static code into a database-backed CMS with a login-protected admin panel. Publishing a post fires a Zapier webhook that posts to your LinkedIn company page.

## What gets built

### 1. Backend (Lovable Cloud)
- **Enable Lovable Cloud** on the project.
- Tables:
  - `blog_posts` — slug, title, category, excerpt, content (JSON blocks), author, date, cover-hint, `is_published`, `linkedin_posted_at`, timestamps.
  - `user_roles` — separate table with `admin` role (secure pattern).
  - `site_settings` — single row storing `zapier_webhook_url` (editable from admin UI).
- RLS policies: public can read only published posts; admins can do everything; settings admin-only.
- Seed migration copies the 7 existing posts from `src/content/blogPosts.js` into the DB so the site keeps working with no visible change.
- Trigger: when a `blog_posts` row flips to `is_published = true` and `linkedin_posted_at` is null, an Edge Function is invoked to POST the payload to the stored Zapier webhook and stamp `linkedin_posted_at`. (Prevents double-posting on edits.)

### 2. Auth
- Email + password login (Lovable Cloud native).
- First sign-up with `info@uniitictechnolabs.com` is auto-granted the `admin` role via a DB trigger. Any other sign-up gets no role and cannot see admin.
- Password HIBP check enabled.
- Auto-confirm email on signup for faster admin setup.

### 3. Public blog pages (visible change: none)
- `/blog` and `/blog/:slug` switch from importing `blogPosts.js` to fetching from Supabase (`is_published = true`).
- Same layout, same cards, same detail page you already have.
- Loading skeleton while fetching.

### 4. Admin panel (new)
- `/admin/login` — email + password.
- `/admin` — dashboard listing all posts (draft + published), New Post button, Settings link.
- `/admin/posts/new` and `/admin/posts/:id` — form: title, slug (auto from title), category, excerpt, date, author, structured content editor (add paragraph / heading / bullet-list blocks), Save Draft / Publish buttons.
- `/admin/settings` — paste + save Zapier webhook URL, test-fire button.
- All admin routes guarded: redirect to `/admin/login` if not admin.

### 5. LinkedIn auto-post flow
- Edge function `publish-blog-linkedin` (called by DB trigger):
  1. Reads `zapier_webhook_url` from `site_settings`.
  2. POSTs JSON: `{ title, excerpt, url: 'https://uniitictechnolabs.com/blog/<slug>', category, date, author }`.
  3. Marks `linkedin_posted_at = now()` on success.
- You then create a Zap: Webhook (Catch Hook) → LinkedIn "Create Company Page Update", map the fields.

## Zapier setup (you do this once)
1. Zapier → Create Zap → Trigger: Webhooks by Zapier → Catch Hook → copy the URL.
2. Action: LinkedIn → Create Company Page Update → connect Uniitic Technolabs page → map: Comment = `{title}\n\n{excerpt}\n\nRead more: {url}`.
3. Turn Zap on, paste webhook URL into `/admin/settings`, hit "Test Fire".

## What stays the same
- All existing pages, styling, animations, colors.
- The blog detail page you just approved.
- Static `blogPosts.js` becomes a one-time seed source; can be deleted later.

## Technical notes
- Uses `user_roles` + `has_role()` security-definer function (no roles on profiles table — safe from privilege escalation).
- Edge function uses `service_role` to bypass RLS when marking `linkedin_posted_at`.
- Trigger uses `pg_net` to invoke the edge function async so the admin `Publish` click stays fast even if Zapier is slow.
- Zapier webhook fetch uses `mode: 'no-cors'` equivalent server-side (edge function, so CORS is not a concern).

## Out of scope (ask if you want them)
- Image uploads for cover images (currently uses category label as visual).
- Rich-text WYSIWYG editor (I'm building a simpler block editor — reliable and matches the current design).
- Scheduled publishing.
- Multiple admins UI (can add manually via DB for now).
