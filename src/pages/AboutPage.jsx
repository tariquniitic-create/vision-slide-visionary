import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight, Target, Eye, Heart, Rocket, ShieldCheck, Users, Sparkles
} from 'lucide-react';

const stats = [
  { value: '200+', label: 'Brands served' },
  { value: '10+', label: 'Years of expertise' },
  { value: '7', label: 'Service verticals' },
  { value: '98%', label: 'Client retention' }
];

const values = [
  { icon: Target, title: 'Result-driven', description: 'Every decision is measured against the impact it has on your growth and ROI.' },
  { icon: Heart, title: 'Client-first', description: 'We treat your business like our own — honest advice, no jargon, real partnership.' },
  { icon: ShieldCheck, title: 'Quality & trust', description: 'Production-grade work, transparent process and security baked in from day one.' },
  { icon: Rocket, title: 'Always evolving', description: 'We adopt modern tools and techniques to keep your brand future-proof.' }
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
};

const AboutPage = () => {
  return (
    <>
      <Helmet>
        <title>About Us | Uniitic Technolabs</title>
        <meta name="description" content="Uniitic Technolabs is a full-service digital agency in Ahmedabad delivering web, software, app development, branding, printing and digital marketing." />
      </Helmet>

      <main className="bg-background min-h-screen pt-[88px]">
        {/* Hero */}
        <section className="relative py-24 md:py-32 overflow-hidden">
          <div
            aria-hidden
            className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full blur-[140px]"
            style={{ background: 'radial-gradient(circle, hsl(var(--accent)/0.25) 0%, transparent 70%)' }}
          />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div {...fadeUp} className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full border border-accent/30 bg-accent/10 text-accent text-sm font-medium">
              <Sparkles className="w-4 h-4" />
              About Uniitic Technolabs
            </motion.div>
            <motion.h1 {...fadeUp} className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6" style={{ letterSpacing: '-0.02em' }}>
              Your end-to-end digital partner
            </motion.h1>
            <motion.p {...fadeUp} className="text-lg md:text-xl text-white/70 max-w-3xl mx-auto leading-relaxed">
              Based in Ahmedabad, Uniitic Technolabs is a full-service digital agency. We design, build
              and grow digital products — websites, software, apps, branding, printing and marketing — all under one roof.
            </motion.p>
          </div>
        </section>

        {/* Stats */}
        <section className="pb-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((s) => (
                <motion.div key={s.label} {...fadeUp} className="text-center p-8 rounded-2xl bg-card border border-white/5">
                  <div className="text-4xl font-extrabold text-white">{s.value}</div>
                  <div className="text-sm text-white/50 mt-2">{s.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission / Vision */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <motion.div {...fadeUp} className="p-10 rounded-2xl bg-card border border-white/5">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-6">
                <Target className="w-6 h-6 text-accent" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-4">Our Mission</h2>
              <p className="text-white/65 leading-relaxed">
                To help businesses of every size grow online with creative, reliable and result-oriented
                digital solutions — combining strategy, design and technology under one roof.
              </p>
            </motion.div>
            <motion.div {...fadeUp} className="p-10 rounded-2xl bg-card border border-white/5">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-6">
                <Eye className="w-6 h-6 text-accent" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-4">Our Vision</h2>
              <p className="text-white/65 leading-relaxed">
                To be the most trusted digital transformation partner for ambitious brands — known for
                quality, transparency and measurable impact on every project we deliver.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Values */}
        <section className="py-24 bg-[#0a0a0a] border-y border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div {...fadeUp} className="text-center mb-16">
              <p className="text-accent font-bold mb-4 tracking-wider uppercase text-sm">What drives us</p>
              <h2 className="text-4xl md:text-5xl font-bold text-white" style={{ letterSpacing: '-0.02em' }}>Our core values</h2>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((v, index) => {
                const Icon = v.icon;
                return (
                  <motion.div
                    key={v.title}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                    className="p-8 rounded-2xl bg-card border border-white/5 hover:border-accent/40 transition-colors duration-300"
                  >
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-5">
                      <Icon className="w-6 h-6 text-accent" />
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">{v.title}</h3>
                    <p className="text-white/55 leading-relaxed text-sm">{v.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-32 text-center px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="max-w-3xl mx-auto">
            <Users className="w-12 h-12 text-accent mx-auto mb-6" />
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Let's build something great</h2>
            <p className="text-xl text-white/60 mb-10">Partner with a team that's invested in your growth.</p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-accent-foreground rounded-xl font-bold text-lg hover:bg-accent/90 hover:-translate-y-1 transition-all duration-300 active:scale-[0.98]"
            >
              <span>Get in touch</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </section>
      </main>
    </>
  );
};

export default AboutPage;
