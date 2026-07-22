
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { Smartphone, Apple, Zap, ShieldCheck, Palette, ArrowUpCircle } from 'lucide-react';

const IphoneApplicationDevelopmentPage = () => {
  const features = [
    { icon: Apple, title: 'Native iOS Apps', description: 'Built with Swift and SwiftUI for a seamless Apple experience.' },
    { icon: Smartphone, title: 'iPhone & iPad', description: 'Universal apps optimized for the entire iOS device range.' },
    { icon: Palette, title: 'Human Interface Design', description: 'Polished, intuitive UI following Apple design guidelines.' },
    { icon: Zap, title: 'High Performance', description: 'Fast, fluid apps that take advantage of Apple hardware.' },
    { icon: ShieldCheck, title: 'Privacy & Security', description: 'Strict adherence to Apple privacy standards and best practices.' },
    { icon: ArrowUpCircle, title: 'App Store Launch', description: 'Complete support for App Store submission and approval.' }
  ];

  const benefits = [
    'Access a premium, high-engagement user base',
    'Deliver flawless experiences across all Apple devices',
    'Boost brand perception with polished native design',
    'Monetize effectively with in-app purchases and subscriptions'
  ];

  return (
    <ServicePageTemplate
      title="iPhone Application Development"
      metaTitle="iPhone App Development Services | Custom iOS Solutions"
      metaDescription="Get custom iPhone app development services from an experienced iOS app development company. We build secure, scalable, Swift-powered apps for businesses."
      description="Reach the world's most premium customers with a flawless mobile experience. We build incredibly fast, beautiful iOS apps that run perfectly on every single iPhone and iPad."
      capabilitiesTitle="Key Capabilities"
      capabilitiesDescription="The exact steps we take to design, build, and launch a premium iOS application that your customers will absolutely love."
      heroImage="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c"
      features={features}
      benefits={benefits}
      slug="iphone-application-development"
      breadcrumbs={[
        { label: 'Services', path: '/#services' },
        { label: 'App Development', path: '/services/app-development' }
      ]}
      backLink="/services/app-development"
      backText="Back to App Development"
    />
  );
};

export default IphoneApplicationDevelopmentPage;
