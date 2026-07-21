
-- Roles enum + user_roles table
CREATE TYPE public.app_role AS ENUM ('admin');

CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.app_role NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);

GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;

ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role public.app_role)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role
  )
$$;

CREATE POLICY "Admins can view roles"
  ON public.user_roles FOR SELECT
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

-- Auto-grant admin to specific email on signup
CREATE OR REPLACE FUNCTION public.handle_new_user_admin()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NEW.email = 'info@uniitictechnolabs.com' THEN
    INSERT INTO public.user_roles (user_id, role)
    VALUES (NEW.id, 'admin')
    ON CONFLICT (user_id, role) DO NOTHING;
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created_admin
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user_admin();

-- Shared updated_at trigger fn
CREATE OR REPLACE FUNCTION public.tg_set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- Blog posts table
CREATE TABLE public.blog_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  content JSONB NOT NULL DEFAULT '[]'::jsonb,
  author TEXT NOT NULL DEFAULT 'Uniitic Team',
  read_time TEXT,
  post_date DATE NOT NULL DEFAULT CURRENT_DATE,
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  wide BOOLEAN NOT NULL DEFAULT FALSE,
  last_row BOOLEAN NOT NULL DEFAULT FALSE,
  is_published BOOLEAN NOT NULL DEFAULT FALSE,
  linkedin_posted_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT SELECT ON public.blog_posts TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.blog_posts TO authenticated;
GRANT ALL ON public.blog_posts TO service_role;

ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read published posts"
  ON public.blog_posts FOR SELECT
  USING (is_published = TRUE OR public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can insert posts"
  ON public.blog_posts FOR INSERT
  TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update posts"
  ON public.blog_posts FOR UPDATE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete posts"
  ON public.blog_posts FOR DELETE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE TRIGGER trg_blog_posts_updated_at
  BEFORE UPDATE ON public.blog_posts
  FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

CREATE INDEX idx_blog_posts_published ON public.blog_posts (is_published, post_date DESC);

-- Site settings (single row)
CREATE TABLE public.site_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  singleton BOOLEAN NOT NULL DEFAULT TRUE UNIQUE,
  zapier_webhook_url TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT, UPDATE ON public.site_settings TO authenticated;
GRANT ALL ON public.site_settings TO service_role;

ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can read settings"
  ON public.site_settings FOR SELECT
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can insert settings"
  ON public.site_settings FOR INSERT
  TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update settings"
  ON public.site_settings FOR UPDATE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE TRIGGER trg_site_settings_updated_at
  BEFORE UPDATE ON public.site_settings
  FOR EACH ROW EXECUTE FUNCTION public.tg_set_updated_at();

INSERT INTO public.site_settings (singleton) VALUES (TRUE);

-- Seed existing blog posts
INSERT INTO public.blog_posts (slug, title, category, excerpt, content, author, read_time, post_date, featured, wide, last_row, is_published) VALUES
('why-your-business-needs-a-custom-website-in-2026', 'Why Your Business Needs a Custom Website in 2026', 'Web Development',
 'Template sites are cheap, but a custom website built for your goals converts more visitors into paying customers. Here is why it matters now.',
 '[{"type":"p","text":"In 2026, your website is not just a brochure — it is your best sales person, working 24/7. A template built for everyone is built for no one. A custom website is engineered around how YOUR customers actually decide to buy."},{"type":"h2","text":"Templates vs. Custom — the real difference"},{"type":"p","text":"Templates give you a look. Custom websites give you a system: fast load, structured content for SEO, conversion-focused layouts, clean analytics, and a codebase you actually own."},{"type":"h2","text":"What a custom website unlocks"},{"type":"list","items":["Higher conversion because every section is written for your buyer","Better Google rankings from clean, semantic code","Faster loads on mobile (where most of your traffic lives)","Integrations with CRM, WhatsApp, payment gateways","Scales with you — no theme locks you in"]},{"type":"h2","text":"When should you switch?"},{"type":"p","text":"If your current site is slow, hard to update, or is not bringing enquiries — you are already paying for a template with lost sales. A custom build pays for itself in months."}]'::jsonb,
 'Uniitic Team', '5 min read', '2026-07-03', TRUE, FALSE, FALSE, TRUE),
('seo-vs-google-ads-which-is-better-for-your-business', 'SEO vs Google Ads — Which Is Better for Your Business?', 'Digital Marketing',
 'Both bring customers, but they play very different roles. Here is how to decide where your marketing rupees should go first.',
 '[{"type":"p","text":"SEO and Google Ads are not enemies. They solve different problems on different timelines."},{"type":"h2","text":"Google Ads: fastest way to enquiries"},{"type":"p","text":"Turn it on today, get calls tomorrow. Great when you need leads NOW, are testing a new service, or want to dominate a launch."},{"type":"h2","text":"SEO: cheapest lead in the long run"},{"type":"p","text":"Takes 3–6 months to compound, but every ranked page brings free traffic forever. Best for businesses building a long-term brand."},{"type":"h2","text":"Our recommendation"},{"type":"p","text":"Run Google Ads for immediate revenue while SEO builds your organic pipeline. Once SEO takes over, scale ads down or push into new keywords."}]'::jsonb,
 'Uniitic Team', '4 min read', '2026-07-06', TRUE, FALSE, FALSE, TRUE),
('how-erp-software-saves-manufacturing-companies-hours-daily', 'How ERP Software Saves Manufacturing Companies Hours Daily', 'Software',
 'The right ERP replaces spreadsheets, phone calls, and guesswork with one dashboard your whole plant runs on.',
 '[{"type":"p","text":"Most SMB manufacturers still run on Excel, WhatsApp groups, and memory. An ERP built for your process changes that in weeks."},{"type":"h2","text":"Where the hours disappear today"},{"type":"list","items":["Chasing stock updates on the phone","Re-typing purchase orders into accounts","Manually calculating batch costs","Physically walking the shop floor to check production status"]},{"type":"h2","text":"What a custom ERP fixes"},{"type":"p","text":"Live inventory, one-click GST invoicing, production scheduling, and real-time dashboards your owners can check from anywhere."}]'::jsonb,
 'Uniitic Team', '6 min read', '2026-07-13', FALSE, FALSE, FALSE, TRUE),
('branding-mistakes-that-quietly-kill-small-businesses', 'Branding Mistakes That Quietly Kill Small Businesses', 'Branding',
 'Bad branding does not fail loudly. It just makes every sale harder and every price feel too high.',
 '[{"type":"p","text":"Branding is not a logo. It is the reason a customer picks you over the cheaper option next door."},{"type":"h2","text":"The mistakes we see most"},{"type":"list","items":["Different logo on the visiting card, website, and Instagram","A tagline nobody understands","Colors that fight each other","No brand guidelines — every designer reinvents you"]},{"type":"h2","text":"The fix"},{"type":"p","text":"A proper branding kit — logo, colors, fonts, tone of voice, usage rules — so every touchpoint feels like the same company."}]'::jsonb,
 'Uniitic Team', '4 min read', '2026-07-15', FALSE, FALSE, FALSE, TRUE),
('shopify-vs-wordpress-woocommerce-for-indian-stores', 'Shopify vs WordPress WooCommerce for Indian Stores', 'Ecommerce',
 'Both can run a great store. The right choice depends on your product count, budget, and how much control you want.',
 '[{"type":"h2","text":"Choose Shopify if…"},{"type":"list","items":["You want to launch fast with less technical overhead","You have a clean catalog under a few hundred SKUs","You are okay paying a monthly platform fee for zero maintenance"]},{"type":"h2","text":"Choose WooCommerce if…"},{"type":"list","items":["You want full ownership of code and data","You need deep customization or Indian payment plug-ins","You have a developer partner to maintain it"]}]'::jsonb,
 'Uniitic Team', '5 min read', '2026-07-20', FALSE, FALSE, FALSE, TRUE),
('exhibition-stall-design-tips-that-actually-attract-visitors', 'Exhibition Stall Design Tips That Actually Attract Visitors', 'Exhibition',
 'Your stall has 3 seconds to make a passing visitor stop. Here is how the best ones do it.',
 '[{"type":"h2","text":"1. One big message, readable from 20 feet"},{"type":"p","text":"Not five products. Not your entire portfolio. One benefit that makes a visitor say \"I need to know more\"."},{"type":"h2","text":"2. Open layout, no barriers"},{"type":"p","text":"Reception counters at the front are visitor-blockers. Pull them to the side, open up entry, invite people in."},{"type":"h2","text":"3. Lighting and height"},{"type":"p","text":"A tall structure with warm lighting outperforms a flat backdrop every time — it makes your stall visible across the hall."}]'::jsonb,
 'Uniitic Team', '4 min read', '2026-07-27', FALSE, FALSE, TRUE, TRUE),
('graphics-design-that-actually-sells', 'Graphics Design That Actually Sells', 'Graphics Design',
 'Pretty designs get likes. Selling designs get customers. Here is the difference — and how to brief a designer for both.',
 '[{"type":"p","text":"The best graphic design is invisible. It gets out of the way and lets the message do the work."},{"type":"h2","text":"The rules we brief every designer with"},{"type":"list","items":["One headline, one image, one action per creative","Contrast > decoration","Show the outcome, not the product","Test 3 variations before scaling ad spend"]}]'::jsonb,
 'Uniitic Team', '5 min read', '2026-07-30', FALSE, TRUE, FALSE, TRUE);
