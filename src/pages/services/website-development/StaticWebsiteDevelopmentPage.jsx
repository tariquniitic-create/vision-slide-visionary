
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { Zap, Shield, DollarSign, Search, FileCode, MonitorSmartphone } from 'lucide-react';

const StaticWebsiteDevelopmentPage = () => {
  const features = [
    { icon: Zap, title: 'Lightning Fast Loading', description: 'We build lightweight pages that load instantly to keep your visitors on the site.' },
    { icon: Search, title: 'SEO Optimized', description: 'Fast load times and clean code give you a massive advantage in Google search rankings.' },
    { icon: Shield, title: 'Maximum Security', description: 'With no backend databases to hack, your business website remains completely locked down and safe.' },
    { icon: DollarSign, title: 'Cost-Effective Hosting', description: 'Save money every month with simple files that require incredibly cheap or even free hosting.' },
    { icon: FileCode, title: 'Clean Architecture', description: 'We write pure, modern code from scratch without relying on slow or bloated plugins.' },
    { icon: MonitorSmartphone, title: 'Fully Responsive', description: 'Your website will look perfect and function smoothly on every phone, tablet, and desktop.' }
  ];

  const benefits = [
    'Keep your visitors engaged with a clean, modern design that is easy to navigate.',
    'Turn more visitors into paying customers with instant load times and clear layouts.',
    'Build your site on a solid foundation so it easily scales up as your business grows.',
    'Stay ahead of your local competitors using the latest, most reliable coding frameworks.'
  ];

  return (
    <ServicePageTemplate
      title="Static Website Development"
      metaTitle="Custom Static Website Development Services | Hire Experts"
      metaDescription="Looking for an affordable static website design company? We deliver professional, secure, and fast static business website development to grow your brand."
      description="Get a fast, secure, and affordable website. We build simple static sites perfect for business portfolios and landing pages that load instantly and never crash."
      heroImage="https://images.unsplash.com/photo-1517694712202-14dd9538aa97"
      features={features}
      benefits={benefits}
      capabilitiesTitle="Key Capabilities"
      capabilitiesDescription="The exact technical advantages of building a lightweight, lightning-fast static website for your business."
      whyChooseTitle="Why choose a static website?"
      whyChooseDescription="We focus entirely on building fast, reliable websites that look incredibly professional while keeping your monthly costs practically at zero."
      ctaTitle="Reay to launch your new site?"
      ctaDescription="Tell us what your business does, and we will build a lightning-fast static website that looks perfect on every device."
      slug="static-website-development"
      breadcrumbs={[
        { label: 'Services', path: '/#services' },
        { label: 'Website Development', path: '/services/website-development' }
      ]}
      backLink="/services/website-development"
      backText="Back to Website Development"
    />
  );
};

export default StaticWebsiteDevelopmentPage;
