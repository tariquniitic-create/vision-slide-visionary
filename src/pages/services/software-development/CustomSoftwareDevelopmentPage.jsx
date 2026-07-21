
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { Code, Shield, Settings, Zap, LifeBuoy, Puzzle } from 'lucide-react';

const CustomSoftwareDevelopmentPage = () => {
  const features = [
    { icon: Settings, title: 'Deep Understanding', description: 'We study exactly how your business works daily before we ever start writing code.' },
    { icon: Code, title: 'Built from Scratch', description: 'We code completely unique systems designed perfectly around how your team actually works.' },
    { icon: Puzzle, title: 'Easy Connections', description: 'We seamlessly link your new custom software directly to the tools you already use.' },
    { icon: Shield, title: 'Maximum Security', description: 'We lock down your entire system to guarantee your most important company data stays safe.' },
    { icon: Zap, title: 'Lightning Fast', description: 'We write clean, lightweight code so your new software runs instantly without ever freezing.' },
    { icon: LifeBuoy, title: 'Ongoing Maintenance', description: 'We handle all the updates, technical fixes, and daily support long after you launch.' }
  ];

  const benefits = [
    'Stop trying to force your team to use confusing apps and get a system built for exactly how they work.',
    'Dominate your competitors by owning completely unique business tools they simply cannot access.',
    'Stop wasting thousands of dollars every single year paying for expensive monthly software subscriptions.',
    'Keep total control of your own platform and easily add new features the moment your business grows.'
  ];

  return (
    <ServicePageTemplate
      title="Custom Software Development"
      metaTitle="Custom Software Development Services | Tailored Solutions"
      metaDescription="As a leading custom software development company, we build scalable custom software development solutions and custom business software development to help you grow."
      description="Stop forcing your business to fit into generic, pre-made apps. We build completely custom software from scratch to solve the exact problems slowing your company down."
      heroImage="https://images.unsplash.com/photo-1555066931-4365d14bab8c"
      features={features}
      benefits={benefits}
      capabilitiesTitle="Key Capabilities"
      capabilitiesDescription="The exact technical steps we take to build a flawless custom system that completely automates your daily work."
      whyChooseTitle="Why invest in custom software?"
      whyChooseDescription="We focus entirely on building a powerful system that fits your daily operations perfectly and saves you serious money long-term."
      ctaTitle="Ready to build your custom software?"
      ctaDescription="Tell us exactly what your business needs to automate, and we will code the platform to make it happen."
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
