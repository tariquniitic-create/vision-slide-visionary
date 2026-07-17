import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Send } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export const openQuoteForm = () => {
  window.dispatchEvent(new CustomEvent('open-quote-form'));
};

const COUNTRY_CODES = [
  { code: '+1', flag: '🇺🇸', label: 'US' },
  { code: '+91', flag: '🇮🇳', label: 'IN' },
  { code: '+44', flag: '🇬🇧', label: 'UK' },
  { code: '+971', flag: '🇦🇪', label: 'AE' },
  { code: '+61', flag: '🇦🇺', label: 'AU' },
  { code: '+65', flag: '🇸🇬', label: 'SG' },
  { code: '+49', flag: '🇩🇪', label: 'DE' },
  { code: '+33', flag: '🇫🇷', label: 'FR' },
];

const initialForm = {
  firstName: '',
  lastName: '',
  email: '',
  countryCode: '+91',
  phone: '',
  requirements: '',
};

const QuoteFormModal = () => {
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    const handler = () => setOpen(true);
    window.addEventListener('open-quote-form', handler);
    return () => window.removeEventListener('open-quote-form', handler);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const close = () => setOpen(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = `Quotation Request from ${form.firstName} ${form.lastName}`;
    const body =
      `Name: ${form.firstName} ${form.lastName}%0A` +
      `Email: ${form.email}%0A` +
      `Phone: ${form.countryCode} ${form.phone}%0A%0A` +
      `Requirements:%0A${form.requirements}`;
    window.location.href = `mailto:info@uniitictechnolabs.com?subject=${encodeURIComponent(subject)}&body=${body}`;
    toast({ title: 'Thank you!', description: "We'll get back to you within one business day." });
    setForm(initialForm);
    setOpen(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={close}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-card border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={close}
              aria-label="Close"
              className="absolute top-4 right-4 p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors z-10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-6 pr-8">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Get a Free Quotation</h2>
              <p className="text-white/60 text-sm">Tell us about your project and we'll get back within one business day.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  name="firstName" value={form.firstName} onChange={handleChange} required maxLength={50}
                  placeholder="First Name*"
                  className="w-full px-4 py-3 rounded-xl bg-background border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-accent transition-colors"
                />
                <input
                  name="lastName" value={form.lastName} onChange={handleChange} required maxLength={50}
                  placeholder="Last Name*"
                  className="w-full px-4 py-3 rounded-xl bg-background border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-accent transition-colors"
                />
              </div>

              <input
                type="email" name="email" value={form.email} onChange={handleChange} required maxLength={255}
                placeholder="Business Email*"
                className="w-full px-4 py-3 rounded-xl bg-background border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-accent transition-colors"
              />

              <div className="flex gap-2">
                <select
                  name="countryCode" value={form.countryCode} onChange={handleChange}
                  className="px-3 py-3 rounded-xl bg-background border border-white/10 text-white focus:outline-none focus:border-accent transition-colors"
                >
                  {COUNTRY_CODES.map((c) => (
                    <option key={c.code} value={c.code} className="bg-background">
                      {c.flag} {c.code}
                    </option>
                  ))}
                </select>
                <input
                  type="tel" name="phone" value={form.phone} onChange={handleChange} required maxLength={15}
                  placeholder="Your Phone Number*"
                  className="flex-1 px-4 py-3 rounded-xl bg-background border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-accent transition-colors"
                />
              </div>

              <textarea
                name="requirements" value={form.requirements} onChange={handleChange} required rows={5} maxLength={1000}
                placeholder="Your Requirements*"
                className="w-full px-4 py-3 rounded-xl bg-background border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-accent transition-colors resize-none"
              />

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-accent text-accent-foreground rounded-xl font-bold hover:bg-accent/90 hover:-translate-y-0.5 transition-all duration-300 active:scale-[0.98]"
              >
                <span>Send Request</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default QuoteFormModal;
