
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { Code, Shield, Settings, Zap, LifeBuoy, Puzzle } from 'lucide-react';

const CustomSoftwareDevelopmentPage = () => {
  const features = [
    { icon: Settings, title: 'Custom Design', description: 'We design your entire website completely from scratch so it looks exactly how you want.' },
    { icon: Code, title: 'Custom Features', description: 'We code specific tools and features to solve the exact problems your daily business faces.' },
    { icon: Puzzle, title: 'Clean Code', description: 'We write pure, secure code without relying on slow, pre-made themes that hurt your site.' },
    { icon: Shield, title: 'System Integrations', description: 'We connect your new website directly to your existing CRM, payment gateways, and daily software.' },
    { icon: Zap, title: 'Lightning Fast Speed', description: 'Because we write the code from scratch, your website loads instantly without any bloated files.' },
    { icon: LifeBuoy, title: 'Perfect Branding', description: 'We make sure every color, font, and button perfectly matches your real-world business identity.' }
  ];

  const benefits = [
    'Instantly stand out from local competitors who are all using the exact same cheap templates.',
    'Own 100% of your website and its code without paying expensive monthly licensing fees.',
    'Save hundreds of hours by building custom tools that automate your exact daily tasks.',
    'Easily add new features and handle more traffic exactly when your business needs to grow.'
  ];

  return (
    <ServicePageTemplate
      title="Custom Software Development"
      metaTitle="Custom Software Development Services | Tailored Solutions"
      metaDescription="As a leading custom software development company, we build scalable custom software development solutions and custom business software development to help you grow."
      description="Stop using the exact same boring templates as your competitors. We build completely custom websites from scratch, designed specifically to fit your exact business needs and sell your services."
      heroImage="https://images.unsplash.com/photo-1555066931-4365d14bab8c"
      features={features}
      benefits={benefits}
      capabilitiesTitle="Key Capabilities"
      capabilitiesDescription="The exact technical standards we follow to build a completely unique, high-performing website from the ground up."
      whyChooseTitle="Why build a custom website?"
      whyChooseDescription="We focus entirely on building a unique platform that perfectly fits your business, automating your daily work and giving you complete ownership of your site."
      ctaTitle="Ready to build from scratch?"
      ctaDescription="Tell us exactly what your business needs to do, and we will code a custom platform to make it happen."
      slug="custom-software-development"
      breadcrumbs={[
        { label: 'Services', path: '/#services' },
        { label: 'Software Development', path: '/services/software-development' }
      ]}
      backLink="/services/software-development"
      backText="Back to Software Development"
    />
  );
};

export default CustomSoftwareDevelopmentPage;
