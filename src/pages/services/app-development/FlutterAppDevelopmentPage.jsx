
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { Layers, Palette, Zap, Code, Smartphone, RefreshCw } from 'lucide-react';

const FlutterAppDevelopmentPage = () => {
  const features = [
    { icon: Layers, title: 'One Core Foundation', description: 'We write one single piece of clean code that powers your mobile business everywhere.' },
    { icon: Palette, title: 'Stunning Visual Design', description: 'We create completely custom, beautiful screens that make your application look incredibly premium instantly.' },
    { icon: Zap, title: 'Lightning Fast Speed', description: 'Your application loads instantly and feels incredibly smooth when your users swipe and tap.' },
    { icon: Code, title: 'Built to Scale', description: 'We structure your application perfectly so you can easily add exciting new features later.' },
    { icon: RefreshCw, title: 'Rapid Development', description: 'We build and test your application much faster to save you serious launch time.' },
    { icon: Smartphone, title: 'Flawless Performance', description: 'Your users get a premium experience that feels exactly like a high-end native application.' }
  ];

  const benefits = [
    'Ship to multiple platforms from one codebase',
    'Deliver stunning, brand-consistent UI everywhere',
    'Speed up development with hot reload',
    'Achieve native performance with Dart compilation'
  ];

  return (
    <ServicePageTemplate
      title="Flutter App Development"
      metaTitle="Flutter App Development Services | Custom Mobile Apps"
      metaDescription="Partner with a Flutter app development company to build custom, cross-platform mobile apps. Get scalable, affordable Flutter app development services."
      description="Launch a stunning application on every device at the exact same time. We build incredibly fast, beautifully designed apps for Apple and Android using one powerful piece of code."
      capabilitiesTitle="Key Capabilities"
      capabilitiesDescription="The exact methods we use to build a beautifully animated, lightning-fast application that runs flawlessly on absolutely any smartphone."
      heroImage="https://images.unsplash.com/photo-1551650975-87deedd944c3"
      features={features}
      benefits={benefits}
      slug="flutter-app-development"
      breadcrumbs={[
        { label: 'Services', path: '/#services' },
        { label: 'App Development', path: '/services/app-development' }
      ]}
      backLink="/services/app-development"
      backText="Back to App Development"
    />
  );
};

export default FlutterAppDevelopmentPage;
