import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Link, useParams, Navigate } from 'react-router-dom';
import { Calendar, Clock, User, ArrowLeft, ArrowRight, Share2, Linkedin } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';


const renderBlock = (block, i) => {
  if (block.type === 'h2') {
    return (
      <h2 key={i} className="text-white text-2xl md:text-3xl font-bold mt-10 mb-4">
        {block.text}
      </h2>
    );
  }
  if (block.type === 'list') {
    return (
      <ul key={i} className="list-disc pl-6 space-y-2 my-4 text-white/80">
        {block.items.map((item, idx) => (
          <li key={idx}>{item}</li>
        ))}
      </ul>
    );
  }
  return (
    <p key={i} className="text-white/80 text-base md:text-lg leading-relaxed my-4">
      {block.text}
    </p>
  );
};

const BlogPostPage = () => {
  const { slug } = useParams();
  const [post, setPost] = useState(undefined); // undefined = loading, null = not found
  const [related, setRelated] = useState([]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const { data } = await supabase
        .from('blog_posts')
        .select('*')
        .eq('slug', slug)
        .eq('is_published', true)
        .maybeSingle();
      if (cancelled) return;
      if (!data) { setPost(null); return; }
      setPost({
        slug: data.slug,
        title: data.title,
        category: data.category,
        excerpt: data.excerpt,
        author: data.author,
        readTime: data.read_time,
        date: new Date(data.post_date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
        content: Array.isArray(data.content) ? data.content : [],
      });
      const { data: rel } = await supabase
        .from('blog_posts')
        .select('slug, title, category, excerpt')
        .eq('is_published', true)
        .neq('slug', slug)
        .order('post_date', { ascending: false })
        .limit(3);
      if (!cancelled) setRelated(rel || []);
    })();
    return () => { cancelled = true; };
  }, [slug]);

  if (post === undefined) {
    return <div className="min-h-screen bg-background flex items-center justify-center text-white/60">Loading…</div>;
  }
  if (post === null) return <Navigate to="/blog" replace />;

  const canonical = `https://uniitictechnolabs.com/blog/${post.slug}`;

  const shareLinkedIn = () =>
    window.open(
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(canonical)}`,
      '_blank',
      'noopener,noreferrer'
    );

  const shareGeneric = async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title: post.title, text: post.excerpt, url: canonical });
      } else {
        await navigator.clipboard.writeText(canonical);
        alert('Link copied to clipboard');
      }
    } catch {
      /* user cancelled */
    }
  };

  return (
    <>
      <Helmet>
        <title>{`${post.title} | Uniitic Technolabs Blog`}</title>
        <meta name="description" content={post.excerpt} />
        <link rel="canonical" href={canonical} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.excerpt} />
        <meta property="og:url" content={canonical} />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: post.title,
          description: post.excerpt,
          datePublished: post.date,
          author: { '@type': 'Organization', name: post.author || 'Uniitic Technolabs' },
          publisher: { '@type': 'Organization', name: 'Uniitic Technolabs' },
          mainEntityOfPage: canonical,
          articleSection: post.category,
        })}</script>
      </Helmet>

      <main className="min-h-screen bg-background pt-32 pb-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-white/60 hover:text-accent transition-colors mb-8 text-sm"
          >
            <ArrowLeft size={16} /> Back to Blog
          </Link>

          <motion.header
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-10"
          >
            <span className="inline-block px-3 py-1 rounded-full border border-accent/30 text-accent text-xs font-semibold uppercase tracking-wide mb-5">
              {post.category}
            </span>
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-6">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-white/60 text-sm">
              <span className="flex items-center gap-2"><User size={14} className="text-accent" />{post.author || 'Uniitic Team'}</span>
              <span className="flex items-center gap-2"><Calendar size={14} className="text-accent" />{post.date}</span>
              {post.readTime && (
                <span className="flex items-center gap-2"><Clock size={14} className="text-accent" />{post.readTime}</span>
              )}
            </div>
          </motion.header>

          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-secondary/40 via-secondary/20 to-transparent aspect-[16/9] mb-12">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,hsl(var(--accent)/0.2),transparent_60%)]" />
            <div className="relative h-full flex items-center justify-center p-8 text-center">
              <span className="text-accent/90 text-2xl md:text-4xl font-bold uppercase tracking-widest">
                {post.category}
              </span>
            </div>
          </div>

          <motion.article
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <p className="text-white/90 text-lg md:text-xl leading-relaxed mb-6 font-medium">
              {post.excerpt}
            </p>
            {(post.content || []).map(renderBlock)}
          </motion.article>

          <div className="mt-12 pt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <span className="text-white/60 text-sm">Share this article</span>
            <div className="flex items-center gap-3">
              <button
                onClick={shareLinkedIn}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-white/15 text-white/80 hover:border-accent hover:text-accent transition-colors text-sm"
              >
                <Linkedin size={16} /> LinkedIn
              </button>
              <button
                onClick={shareGeneric}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-white/15 text-white/80 hover:border-accent hover:text-accent transition-colors text-sm"
              >
                <Share2 size={16} /> Copy Link
              </button>
            </div>
          </div>
        </div>

        {/* Related */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-8">Keep Reading</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((p) => (
              <Link
                key={p.slug}
                to={`/blog/${p.slug}`}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-secondary/40 via-secondary/20 to-transparent p-6 hover:border-accent/40 transition-colors"
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,hsl(var(--accent)/0.15),transparent_60%)]" />
                <div className="relative">
                  <span className="inline-block px-3 py-1 rounded-full border border-white/20 text-accent text-xs font-semibold uppercase tracking-wide mb-4">
                    {p.category}
                  </span>
                  <h3 className="text-white text-lg font-bold leading-snug mb-3 group-hover:text-accent transition-colors">
                    {p.title}
                  </h3>
                  <p className="text-white/60 text-sm line-clamp-2 mb-4">{p.excerpt}</p>
                  <span className="inline-flex items-center gap-1.5 text-accent text-sm font-semibold">
                    Read More <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
          <div className="text-center glass rounded-2xl border border-white/10 p-10">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Liked what you read?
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

export default BlogPostPage;
