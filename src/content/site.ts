/**
 * Single source of truth for editable site copy.
 * Edit this file, save, and the site updates everywhere the values are used.
 * No admin login, database, or image uploads — this is content-in-code.
 */

export const siteContent = {
  // ------- Contact info (used by Footer, WhatsApp widget, Contact page) -------
  contact: {
    email: 'info@uniitictechnolabs.com',
    phones: [
      { label: '+91 99980 09105', tel: '+919998009105' },
      { label: '+91 96384 48530', tel: '+919638448530' },
    ],
    whatsappNumber: '919998009105', // digits only, country code first
    address:
      'Plot No. 28, Shakriba Estate, Vatva GIDC, Phase IV, Ahmedabad, Gujarat - 382445.',
    socials: {
      facebook: 'https://facebook.com',
      linkedin: 'https://linkedin.com',
      youtube: 'https://youtube.com',
      instagram: 'https://instagram.com',
    },
  },

  // ------- Brand copy -------
  brand: {
    name: 'Uniitic Technolabs',
    tagline:
      'We are a complete digital agency. We build custom websites, software, and apps while running marketing campaigns that actually grow your business.',
  },

  // ------- Homepage hero -------
  homeHero: {
    eyebrow: 'The Web Development & Digital Marketing Agency Ahmedabad Trusts.',
    titleLine1: 'Uniitic',
    titleLine2: 'Technolabs',
    subtitle:
      'We build custom websites, apps, and software. Then we use SEO and performance marketing to put them in front of your customers. Everything you need to grow is right here.',
    primaryCta: { label: 'Explore our services', href: '#services' },
    secondaryCta: { label: 'Get a quotation', href: '#contact' },
    trustedByLabel: 'Trusted by 200+ brands',
  },

  // ------- Homepage stats strip -------
  homeStats: [
    { value: '200+', label: 'Brands served' },
    { value: '7', label: 'Service verticals' },
    { value: '10+', label: 'Years of expertise' },
    { value: '98%', label: 'Client retention' },
  ],

  // ------- Services list (shown in footer + homepage services grid) -------
  services: [
    { name: 'Website Development', path: '/services/website-development' },
    { name: 'Software Development', path: '/services/software-development' },
    { name: 'App Development', path: '/services/app-development' },
    { name: 'Branding', path: '/services/branding' },
    { name: 'Digital Marketing', path: '/services/digital-marketing' },
    { name: 'Printing', path: '/services/printing' },
    { name: 'Exhibition Stall', path: '/services/exhibition-stall' },
  ],

  // ------- Footer-only links -------
  footerImportantLinks: [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/#about' },
    { name: 'Contact Us', path: '/#contact' },
    { name: 'Our Work', path: '/#work' },
    { name: 'Industry Solutions', path: '/services/industry' },
    { name: 'Exhibition Stall', path: '/services/exhibition-stall' },
  ],
} as const;

export type SiteContent = typeof siteContent;
