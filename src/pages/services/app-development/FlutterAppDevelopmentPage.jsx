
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
    'Launch your application on Apple and Android on the exact same day using just one development team.',
    'Give your users a completely beautiful, highly custom design that looks absolutely perfect on any screen.',
    'See new features and visual updates instantly during the building process to get your product launched months faster.',
    'Guarantee an incredibly smooth, fast experience for your users that feels exactly like a premium native application.'
  ];

  return (
    <ServicePageTemplate
      title="Flutter App Development"
      metaTitle="Flutter App Development Services | Custom Mobile Apps"
      metaDescription="Partner with a Flutter app development company to build custom, cross-platform mobile apps. Get scalable, affordable Flutter app development services."
      description="Launch a stunning application on every device at the exact same time. We build incredibly fast, beautifully designed apps for Apple and Android using one powerful piece of code."
      capabilitiesTitle="Key Capabilities"
      capabilitiesDescription="The exact methods we use to build a beautifully animated, lightning-fast application that runs flawlessly on absolutely any smartphone."
      whyChooseTitle="Why build a Flutter app?"
      whyChooseDescription="We focus completely on giving you a gorgeous, lightning-fast application that reaches every single customer without costing you double the development time."
      ctaTitle="Ready to build your mobile app?"
      ctaDescription="Tell us about your business goals, and we will code the exact cross-platform application you need to reach them."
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
