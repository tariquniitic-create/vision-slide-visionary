import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { useToast } from '@/components/ui/use-toast';
import { MapPin, Phone, Mail, Clock, Send, MessageCircle } from 'lucide-react';

const contactInfo = [
  {
    icon: MapPin,
    title: 'Visit us',
    lines: ['Plot No. 28, Shakriba Estate, Vatva GIDC,', 'Phase IV, Ahmedabad, Gujarat - 382445.']
  },
  {
    icon: Phone,
    title: 'Call us',
    lines: [
      { text: '+91 99980 09105', href: 'tel:+919998009105' },
      { text: '+91 96384 48530', href: 'tel:+919638448530' }
    ]
  },
  {
    icon: Mail,
    title: 'Email us',
    lines: [{ text: 'info@uniitictechnolabs.com', href: 'mailto:info@uniitictechnolabs.com' }]
  },
  {
    icon: Clock,
    title: 'Working hours',
    lines: ['Mon – Sat: 10:00 AM – 7:00 PM', 'Sunday: Closed']
  }
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
};

const ContactPage = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const body = `Name: ${form.name}%0APhone: ${form.phone}%0AMessage: ${form.message}`;
    window.location.href = `mailto:info@uniitictechnolabs.com?subject=Enquiry from ${encodeURIComponent(form.name)}&body=${body}`;
    toast({ title: 'Opening your email app', description: "We'll get back to you within one business day." });
  };

  return (
    <>
      <Helmet>
        <title>Contact Us | Uniitic Technolabs</title>
        <meta name="description" content="Get in touch with Uniitic Technolabs in Ahmedabad for web, app, software development, branding, printing and digital marketing services." />
      </Helmet>

      <main className="bg-background min-h-screen pt-[88px]">
        {/* Hero */}
        <section className="relative py-20 md:py-28 overflow-hidden text-center">
          <div
            aria-hidden
            className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full blur-[140px]"
            style={{ background: 'radial-gradient(circle, hsl(var(--accent)/0.22) 0%, transparent 70%)' }}
          />
          <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.h1 {...fadeUp} className="text-4xl md:text-6xl font-extrabold text-white mb-6" style={{ letterSpacing: '-0.02em' }}>
              Let's talk
            </motion.h1>
            <motion.p {...fadeUp} className="text-lg md:text-xl text-white/70 leading-relaxed">
              Tell us about your project and we'll get back to you within one business day.
            </motion.p>
          </div>
        </section>

        {/* Info + Form */}
        <section className="pb-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Info */}
            <motion.div {...fadeUp} className="grid grid-cols-1 sm:grid-cols-2 gap-6 content-start">
              {contactInfo.map((info) => {
                const Icon = info.icon;
                return (
                  <div key={info.title} className="p-6 rounded-2xl bg-card border border-white/5">
                    <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5 text-accent" />
                    </div>
                    <h3 className="text-white font-semibold mb-2">{info.title}</h3>
                    <div className="space-y-1">
                      {info.lines.map((line, i) =>
                        typeof line === 'string' ? (
                          <p key={i} className="text-white/55 text-sm leading-relaxed">{line}</p>
                        ) : (
                          <a key={i} href={line.href} className="block text-white/55 text-sm hover:text-accent transition-colors">{line.text}</a>
                        )
                      )}
                    </div>
                  </div>
                );
              })}
              <a
                href="https://wa.me/919998009105"
                target="_blank"
                rel="noopener noreferrer"
                className="sm:col-span-2 flex items-center justify-center gap-3 p-5 rounded-2xl bg-accent/10 border border-accent/30 text-accent font-semibold hover:bg-accent/20 transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                Chat with us on WhatsApp
              </a>
            </motion.div>

            {/* Form */}
            <motion.form {...fadeUp} onSubmit={handleSubmit} className="p-8 rounded-2xl bg-card border border-white/5 space-y-5">
              <div>
                <label className="block text-sm text-white/70 mb-2">Full name</label>
                <input
                  name="name" value={form.name} onChange={handleChange} required
                  className="w-full px-4 py-3 rounded-xl bg-background border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-accent transition-colors"
                  placeholder="Your name"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm text-white/70 mb-2">Email</label>
                  <input
                    type="email" name="email" value={form.email} onChange={handleChange} required
                    className="w-full px-4 py-3 rounded-xl bg-background border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-accent transition-colors"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm text-white/70 mb-2">Phone</label>
                  <input
                    name="phone" value={form.phone} onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-background border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-accent transition-colors"
                    placeholder="+91"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm text-white/70 mb-2">Message</label>
                <textarea
                  name="message" value={form.message} onChange={handleChange} required rows={5}
                  className="w-full px-4 py-3 rounded-xl bg-background border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-accent transition-colors resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 bg-accent text-accent-foreground rounded-xl font-bold text-lg hover:bg-accent/90 hover:-translate-y-0.5 transition-all duration-300 active:scale-[0.98]"
              >
                <span>Send message</span>
                <Send className="w-5 h-5" />
              </button>
            </motion.form>
          </div>
        </section>
      </main>
    </>
  );
};

export default ContactPage;
