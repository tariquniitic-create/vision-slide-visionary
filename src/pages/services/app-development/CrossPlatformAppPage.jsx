
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { Layers, Smartphone, Zap, GitBranch, RefreshCw, Globe } from 'lucide-react';

const CrossPlatformAppPage = () => {
  const features = [
    { icon: Layers, title: 'One Foundation', description: 'We write one single piece of code that powers both your Apple and Android applications.' },
    { icon: Smartphone, title: 'Perfect Brand Look', description: 'Give every single user the exact same beautiful experience no matter what phone they use.' },
    { icon: Zap, title: 'Lightning Fast Speed', description: 'Your application loads instantly and feels incredibly smooth when your customers swipe and tap.' },
    { icon: GitBranch, title: 'Rapid Launch', description: 'Get your product into the market months faster by building everything at the same time.' },
    { icon: RefreshCw, title: 'Simple Updates', description: 'Easily push exciting new features and fast bug fixes to absolutely every user instantly.' },
    { icon: Globe, title: 'Global Audience', description: 'Put your business directly into the pockets of millions of potential customers across the globe.' }
  ];

  const benefits = [
    'Reduce cost and effort with shared code',
    'Reach the largest possible audience',
    'Maintain consistency across all platforms',
    'Get to market faster with unified development'
  ];

  return (
    <ServicePageTemplate
      title="Cross Platform App Development"
      metaTitle="Cross Platform App Development Services | Mobile Apps"
      metaDescription="Hire a cross platform app development company to build custom, scalable mobile apps. We deliver hybrid and multi-platform app development services."
      description="Launch your business on Apple and Android at the exact same time. We build incredibly fast, powerful applications that work perfectly on every single device without doubling your costs."
      capabilitiesTitle="Key Capabilities"
      capabilitiesDescription="The exact methods we use to build one single, powerful application that completely covers your entire mobile market."
      heroImage="https://images.unsplash.com/photo-1526498460520-4c246339dccb"
      features={features}
      benefits={benefits}
      slug="cross-platform-app"
      breadcrumbs={[
        { label: 'Services', path: '/#services' },
        { label: 'App Development', path: '/services/app-development' }
      ]}
      backLink="/services/app-development"
      backText="Back to App Development"
    />
  );
};

export default CrossPlatformAppPage;
