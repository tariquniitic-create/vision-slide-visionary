import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Calendar, ArrowRight } from 'lucide-react';

const monthBanner = 'JULY 2026';

const posts = [
  {
    slug: 'why-your-business-needs-a-custom-website-in-2026',
    category: 'Web Development',
    date: 'July 3, 2026',
    title: 'Why Your Business Needs a Custom Website in 2026',
    excerpt:
      'Template sites are cheap, but a custom website built for your goals converts more visitors into paying customers. Here is why it matters now.',
    featured: true,
  },
  {
    slug: 'seo-vs-google-ads-which-is-better-for-your-business',
    category: 'Digital Marketing',
    date: 'July 6, 2026',
    title: 'Why Your Business Needs a Custom Website in 2026',
    excerpt:
      'Template sites are cheap, but a custom website built for your goals converts more visitors into paying customers. Here is why it matters now.',
    featured: true,
  },
  {
    slug: 'how-erp-software-saves-manufacturing-companies-hours-daily',
    category: 'Software',
    date: 'July 13, 2026',
    title: 'Why Your Business Needs a Custom Website in 2026',
    excerpt:
      'Template sites are cheap, but a custom website built for your goals converts more visitors into paying customers. Here is why it matters now.',
  },
  {
    slug: 'branding-mistakes-that-quietly-kill-small-businesses',
    category: 'Branding',
    date: 'July 15, 2026',
    title: 'Why Your Business Needs a Custom Website in 2026',
    excerpt:
      'Template sites are cheap, but a custom website built for your goals converts more visitors into paying customers. Here is why it matters now.',
  },
  {
    slug: 'shopify-vs-wordpress-woocommerce-for-indian-stores',
    category: 'Ecommerce',
    date: 'July 20, 2026',
    title: 'Why Your Business Needs a Custom Website in 2026',
    excerpt:
      'Template sites are cheap, but a custom website built for your goals converts more visitors into paying customers. Here is why it matters now.',
  },
  {
    slug: 'exhibition-stall-design-tips-that-actually-attract-visitors',
    category: 'Exhibition',
    date: 'July 27, 2026',
    title: 'Why Your Business Needs a Custom Website in 2026',
    lastRow: true,
    excerpt:
      'Template sites are cheap, but a custom website built for your goals converts more visitors into paying customers. Here is why it matters now.',
  },
  {
    slug: 'graphics-design-that-actually-sells',
    category: 'Graphics Design',
    date: 'July 30, 2026',
    title: 'Why Your Business Needs a Custom Website in 2026',
    excerpt:
      'Template sites are cheap, but a custom website built for your goals converts more visitors into paying customers. Here is why it matters now.',
    wide: true,
  },
];

const BlogCard = ({ post, className = '', aspect = 'aspect-[16/9]' }) => (
  <motion.article
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.4 }}
    className={`flex flex-col ${className}`}
  >
    <div className={`relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-secondary/40 via-secondary/20 to-transparent ${aspect} flex flex-col justify-between p-6 group hover:border-accent/40 transition-colors`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,hsl(var(--accent)/0.15),transparent_60%)]" />

      <div className="relative flex flex-col h-full">
        <span className="inline-block self-start px-3 py-1 rounded-full border border-white/20 text-accent text-xs font-semibold uppercase tracking-wide mb-4">
          {post.category}
        </span>

        <div className="flex-1 flex flex-col items-center justify-center text-center">
          <h2 className="text-white text-xl md:text-2xl font-bold leading-snug mb-3">
            {post.title}
          </h2>
          <p className="text-white/70 text-sm leading-relaxed line-clamp-3">
            {post.excerpt}
          </p>
        </div>

        <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/10">
          <div className="flex items-center gap-2 text-white/70 text-sm">
            <Calendar size={14} className="text-accent" />
            <span>{post.date.toUpperCase()}</span>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 text-accent text-sm font-semibold hover:gap-2.5 transition-all"
          >
            Read More <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  </motion.article>
);

const BlogPage = () => {
  const featured = posts.filter((p) => p.featured);
  const middle = posts.filter((p) => !p.featured && !p.wide && !p.lastRow);
  const lastRowSmall = posts.filter((p) => p.lastRow);
  const wide = posts.filter((p) => p.wide);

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
            className="text-center max-w-3xl mx-auto mb-14"
          >
            <span className="inline-block px-4 py-1.5 rounded-full border border-accent/30 text-accent text-sm font-medium mb-4">
              Our Blog
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-5">
              Ideas That Help You Grow
            </h1>
            <p className="text-white/60 text-base leading-relaxed">
              Practical thinking on websites, software, branding, and marketing — written by the team that builds them every day.
            </p>
          </motion.div>

          {/* Month banner */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-r from-secondary/40 via-secondary/20 to-secondary/40 py-12 mb-14 text-center"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,hsl(var(--accent)/0.15),transparent_70%)]" />
            <h2 className="relative text-accent text-3xl md:text-5xl font-bold tracking-widest">
              {monthBanner}
            </h2>
          </motion.div>

          {/* Featured row: 2 large cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            {featured.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>

          {/* 3-up row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
            {middle.map((post) => (
              <BlogCard key={post.slug} post={post} aspect="aspect-square" />
            ))}
          </div>

          {/* Wide row: 1 small + 1 wide */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {lastRowSmall.map((post) => (
              <BlogCard key={post.slug} post={post} aspect="aspect-square" />
            ))}
            {wide.map((post) => (
              <BlogCard key={post.slug} post={post} className="md:col-span-2" aspect="aspect-[2/1]" />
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
