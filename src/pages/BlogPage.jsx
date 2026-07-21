import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Calendar, User, ArrowRight } from 'lucide-react';

const posts = [
  {
    slug: 'why-your-business-needs-a-custom-website-in-2026',
    title: 'Why Your Business Needs a Custom Website in 2026',
    excerpt:
      'Template sites are cheap, but a custom website built for your goals converts more visitors into paying customers. Here is why it matters now.',
    author: 'Uniitic Team',
    date: 'July 10, 2026',
    category: 'Web Development',
  },
  {
    slug: 'seo-vs-google-ads-which-is-better-for-your-business',
    title: 'SEO vs Google Ads: Which Is Better For Your Business?',
    excerpt:
      'Both bring traffic, but they work very differently. Learn which one fits your budget, your timeline, and the kind of customers you want.',
    author: 'Uniitic Team',
    date: 'June 28, 2026',
    category: 'Digital Marketing',
  },
  {
    slug: 'how-erp-software-saves-manufacturing-companies-hours-daily',
    title: 'How ERP Software Saves Manufacturing Companies Hours Daily',
    excerpt:
      'Stop juggling spreadsheets and disconnected tools. A tailored ERP brings sales, inventory, HR, and accounts into one live dashboard.',
    author: 'Uniitic Team',
    date: 'June 14, 2026',
    category: 'Software',
  },
  {
    slug: 'branding-mistakes-that-quietly-kill-small-businesses',
    title: 'Branding Mistakes That Quietly Kill Small Businesses',
    excerpt:
      'Your logo, colors, and voice are silently telling customers whether to trust you. Avoid these common branding traps.',
    author: 'Uniitic Team',
    date: 'May 30, 2026',
    category: 'Branding',
  },
  {
    slug: 'shopify-vs-wordpress-woocommerce-for-indian-stores',
    title: 'Shopify vs WordPress WooCommerce for Indian Stores',
    excerpt:
      'Picking the right ecommerce platform decides your speed, cost, and long-term scalability. Here is a practical breakdown.',
    author: 'Uniitic Team',
    date: 'May 18, 2026',
    category: 'Ecommerce',
  },
  {
    slug: 'exhibition-stall-design-tips-that-actually-attract-visitors',
    title: 'Exhibition Stall Design Tips That Actually Attract Visitors',
    excerpt:
      'A stall is your 3-day showroom. Use these design principles to stand out on the floor and get real leads, not just footfall.',
    author: 'Uniitic Team',
    date: 'May 05, 2026',
    category: 'Exhibition',
  },
];

const BlogPage = () => {
  return (
    <>
      <Helmet>
        <title>Blog | Uniitic Technolabs - Web, Software & Marketing Insights</title>
        <meta
          name="description"
          content="Insights, guides, and case studies from Uniitic Technolabs on web development, software, branding, and digital marketing that grow your business."
        />
        <link rel="canonical" href="https://uniitictechnolabs.com/blog" />
      </Helmet>

      <main className="min-h-screen bg-background pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="inline-block px-4 py-1.5 rounded-full border border-accent/30 text-accent text-sm font-medium mb-4">
              Our Blog
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ideas That Help You Grow
            </h1>
            <p className="text-white/60 text-lg leading-relaxed">
              Practical thinking on websites, software, branding, and marketing — written by the team that builds them every day.
            </p>
          </motion.div>

          {/* Posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, idx) => (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group glass rounded-2xl border border-white/10 overflow-hidden hover:border-accent/40 transition-colors flex flex-col"
              >
                <div className="aspect-[16/9] bg-gradient-to-br from-accent/20 via-secondary/10 to-transparent flex items-center justify-center">
                  <span className="text-accent/60 text-sm font-semibold tracking-wider uppercase">
                    {post.category}
                  </span>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-4 text-xs text-white/50 mb-3">
                    <span className="flex items-center gap-1.5">
                      <Calendar size={14} /> {post.date}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <User size={14} /> {post.author}
                    </span>
                  </div>
                  <h2 className="text-xl font-bold text-white mb-3 group-hover:text-accent transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-white/60 text-sm leading-relaxed mb-6 flex-1">
                    {post.excerpt}
                  </p>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 text-accent text-sm font-semibold hover:gap-3 transition-all"
                  >
                    Read More <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-20 text-center glass rounded-2xl border border-white/10 p-10">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Have a project in mind?
            </h2>
            <p className="text-white/60 mb-6 max-w-xl mx-auto">
              Let's turn your idea into a website, app, or brand that actually drives results.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-accent-foreground rounded-lg font-semibold hover:bg-accent/90 transition-colors"
            >
              Get in touch <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </main>
    </>
  );
};

export default BlogPage;
