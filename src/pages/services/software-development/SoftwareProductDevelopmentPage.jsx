
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { Rocket, Target, Layers, Users, RefreshCw, Zap } from 'lucide-react';

const SoftwareProductDevelopmentPage = () => {
  const features = [
    { icon: Target, title: 'Idea Validation', description: 'We make sure your software actually solves a real problem before we start writing code.' },
    { icon: Rocket, title: 'Quick Launch (MVP)', description: 'We build a fast, core version of your product so you can test it immediately.' },
    { icon: Layers, title: 'Built to Grow', description: 'We create a solid technical foundation that handles massive traffic when your product gets popular.' },
    { icon: Users, title: 'Easy to Use', description: 'We design incredibly simple and clean screens so your new users never get confused.' },
    { icon: RefreshCw, title: 'Constant Updates', description: 'We keep improving your software and adding new features based exactly on user feedback.' },
    { icon: Zap, title: 'Lightning Fast', description: 'We guarantee your software loads instantly and never crashes, even during your biggest traffic spikes.' }
  ];

  const benefits = [
    'Launch your software months faster by focusing only on the core features that actually matter to your first users.',
    'Stop wasting money on features no one wants by building and testing a fast, simple version of your product first.',
    'Keep your users coming back every day by constantly improving the app based exactly on their live feedback.',
    'Dominate your market from day one with a product that looks incredible, runs instantly, and never crashes.'
  ];

  return (
    <ServicePageTemplate
      title="Software Product Development"
      metaTitle="Software Product Development Services | End-to-End Solutions"
      metaDescription="Looking for a software product development company? Get custom software product development and MVP services to build, scale, and launch enterprise solutions."
      description="Turn your big idea into a real, money-making software product. We take you completely from a rough sketch all the way to a fully launched, market-ready application."
      heroImage="https://images.unsplash.com/photo-1551288049-bebda4e38f71"
      features={features}
      benefits={benefits}
      capabilitiesTitle="Key Capabilities Grid"
      capabilitiesDescription="The exact steps we take to build, test, and launch a powerful software product that people actually want to pay for."
      whyChooseTitle="Why build your product with us?"
      whyChooseDescription="We care about one thing: making sure your idea actually launches, gets real users, and starts making money without burning your entire budget."
      ctaTitle="Ready to launch your software?"
      ctaDescription="Tell us about your big idea, and we will build the exact product you need to start getting paying users."
      slug="software-product-development"
      breadcrumbs={[
        { label: 'Services', path: '/#services' },
        { label: 'Software Development', path: '/services/software-development' }
      ]}
      backLink="/services/software-development"
      backText="Back to Software Development"
    />
  );
};

export default SoftwareProductDevelopmentPage;
