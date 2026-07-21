// Central blog post data. Add new posts here — they render on /blog and /blog/:slug.
// To auto-post to LinkedIn on publish, see supabase/functions/publish-blog-linkedin.

export const blogPosts = [
  {
    slug: 'why-your-business-needs-a-custom-website-in-2026',
    category: 'Web Development',
    date: 'July 3, 2026',
    title: 'Why Your Business Needs a Custom Website in 2026',
    excerpt:
      'Template sites are cheap, but a custom website built for your goals converts more visitors into paying customers. Here is why it matters now.',
    author: 'Uniitic Team',
    readTime: '5 min read',
    featured: true,
    content: [
      { type: 'p', text: 'In 2026, your website is not just a brochure — it is your best sales person, working 24/7. A template built for everyone is built for no one. A custom website is engineered around how YOUR customers actually decide to buy.' },
      { type: 'h2', text: 'Templates vs. Custom — the real difference' },
      { type: 'p', text: 'Templates give you a look. Custom websites give you a system: fast load, structured content for SEO, conversion-focused layouts, clean analytics, and a codebase you actually own.' },
      { type: 'h2', text: 'What a custom website unlocks' },
      { type: 'list', items: ['Higher conversion because every section is written for your buyer', 'Better Google rankings from clean, semantic code', 'Faster loads on mobile (where most of your traffic lives)', 'Integrations with CRM, WhatsApp, payment gateways', 'Scales with you — no theme locks you in'] },
      { type: 'h2', text: 'When should you switch?' },
      { type: 'p', text: 'If your current site is slow, hard to update, or is not bringing enquiries — you are already paying for a template with lost sales. A custom build pays for itself in months.' },
    ],
  },
  {
    slug: 'seo-vs-google-ads-which-is-better-for-your-business',
    category: 'Digital Marketing',
    date: 'July 6, 2026',
    title: 'SEO vs Google Ads — Which Is Better for Your Business?',
    excerpt:
      'Both bring customers, but they play very different roles. Here is how to decide where your marketing rupees should go first.',
    author: 'Uniitic Team',
    readTime: '4 min read',
    featured: true,
    content: [
      { type: 'p', text: 'SEO and Google Ads are not enemies. They solve different problems on different timelines.' },
      { type: 'h2', text: 'Google Ads: fastest way to enquiries' },
      { type: 'p', text: 'Turn it on today, get calls tomorrow. Great when you need leads NOW, are testing a new service, or want to dominate a launch.' },
      { type: 'h2', text: 'SEO: cheapest lead in the long run' },
      { type: 'p', text: 'Takes 3–6 months to compound, but every ranked page brings free traffic forever. Best for businesses building a long-term brand.' },
      { type: 'h2', text: 'Our recommendation' },
      { type: 'p', text: 'Run Google Ads for immediate revenue while SEO builds your organic pipeline. Once SEO takes over, scale ads down or push into new keywords.' },
    ],
  },
  {
    slug: 'how-erp-software-saves-manufacturing-companies-hours-daily',
    category: 'Software',
    date: 'July 13, 2026',
    title: 'How ERP Software Saves Manufacturing Companies Hours Daily',
    excerpt:
      'The right ERP replaces spreadsheets, phone calls, and guesswork with one dashboard your whole plant runs on.',
    author: 'Uniitic Team',
    readTime: '6 min read',
    content: [
      { type: 'p', text: 'Most SMB manufacturers still run on Excel, WhatsApp groups, and memory. An ERP built for your process changes that in weeks.' },
      { type: 'h2', text: 'Where the hours disappear today' },
      { type: 'list', items: ['Chasing stock updates on the phone', 'Re-typing purchase orders into accounts', 'Manually calculating batch costs', 'Physically walking the shop floor to check production status'] },
      { type: 'h2', text: 'What a custom ERP fixes' },
      { type: 'p', text: 'Live inventory, one-click GST invoicing, production scheduling, and real-time dashboards your owners can check from anywhere.' },
    ],
  },
  {
    slug: 'branding-mistakes-that-quietly-kill-small-businesses',
    category: 'Branding',
    date: 'July 15, 2026',
    title: 'Branding Mistakes That Quietly Kill Small Businesses',
    excerpt:
      'Bad branding does not fail loudly. It just makes every sale harder and every price feel too high.',
    author: 'Uniitic Team',
    readTime: '4 min read',
    content: [
      { type: 'p', text: 'Branding is not a logo. It is the reason a customer picks you over the cheaper option next door.' },
      { type: 'h2', text: 'The mistakes we see most' },
      { type: 'list', items: ['Different logo on the visiting card, website, and Instagram', 'A tagline nobody understands', 'Colors that fight each other', 'No brand guidelines — every designer reinvents you'] },
      { type: 'h2', text: 'The fix' },
      { type: 'p', text: 'A proper branding kit — logo, colors, fonts, tone of voice, usage rules — so every touchpoint feels like the same company.' },
    ],
  },
  {
    slug: 'shopify-vs-wordpress-woocommerce-for-indian-stores',
    category: 'Ecommerce',
    date: 'July 20, 2026',
    title: 'Shopify vs WordPress WooCommerce for Indian Stores',
    excerpt:
      'Both can run a great store. The right choice depends on your product count, budget, and how much control you want.',
    author: 'Uniitic Team',
    readTime: '5 min read',
    content: [
      { type: 'h2', text: 'Choose Shopify if…' },
      { type: 'list', items: ['You want to launch fast with less technical overhead', 'You have a clean catalog under a few hundred SKUs', 'You are okay paying a monthly platform fee for zero maintenance'] },
      { type: 'h2', text: 'Choose WooCommerce if…' },
      { type: 'list', items: ['You want full ownership of code and data', 'You need deep customization or Indian payment plug-ins', 'You have a developer partner to maintain it'] },
    ],
  },
  {
    slug: 'exhibition-stall-design-tips-that-actually-attract-visitors',
    category: 'Exhibition',
    date: 'July 27, 2026',
    title: 'Exhibition Stall Design Tips That Actually Attract Visitors',
    excerpt:
      'Your stall has 3 seconds to make a passing visitor stop. Here is how the best ones do it.',
    author: 'Uniitic Team',
    readTime: '4 min read',
    lastRow: true,
    content: [
      { type: 'h2', text: '1. One big message, readable from 20 feet' },
      { type: 'p', text: 'Not five products. Not your entire portfolio. One benefit that makes a visitor say "I need to know more".' },
      { type: 'h2', text: '2. Open layout, no barriers' },
      { type: 'p', text: 'Reception counters at the front are visitor-blockers. Pull them to the side, open up entry, invite people in.' },
      { type: 'h2', text: '3. Lighting and height' },
      { type: 'p', text: 'A tall structure with warm lighting outperforms a flat backdrop every time — it makes your stall visible across the hall.' },
    ],
  },
  {
    slug: 'graphics-design-that-actually-sells',
    category: 'Graphics Design',
    date: 'July 30, 2026',
    title: 'Graphics Design That Actually Sells',
    excerpt:
      'Pretty designs get likes. Selling designs get customers. Here is the difference — and how to brief a designer for both.',
    author: 'Uniitic Team',
    readTime: '5 min read',
    wide: true,
    content: [
      { type: 'p', text: 'The best graphic design is invisible. It gets out of the way and lets the message do the work.' },
      { type: 'h2', text: 'The rules we brief every designer with' },
      { type: 'list', items: ['One headline, one image, one action per creative', 'Contrast > decoration', 'Show the outcome, not the product', 'Test 3 variations before scaling ad spend'] },
    ],
  },
];

export const getPostBySlug = (slug) => blogPosts.find((p) => p.slug === slug);
