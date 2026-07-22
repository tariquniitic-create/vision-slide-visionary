
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { Smartphone, Apple, Zap, ShieldCheck, Palette, ArrowUpCircle } from 'lucide-react';

const IphoneApplicationDevelopmentPage = () => {
  const features = [
    { icon: Apple, title: 'Built for Apple', description: 'We code your application specifically for iOS so it feels incredibly premium and natural.' },
    { icon: Smartphone, title: 'Universal Devices', description: 'We ensure your new application looks absolutely perfect on every single iPhone and iPad.' },
    { icon: Palette, title: 'Beautiful Design', description: 'We create incredibly clean screens that match the strict, premium look Apple users expect.' },
    { icon: Zap, title: 'Lightning Fast', description: 'We write clean code so your application loads instantly and runs completely without lag.' },
    { icon: ShieldCheck, title: 'Maximum Security', description: 'We lock down your entire platform to keep all private customer data completely safe.' },
    { icon: ArrowUpCircle, title: 'App Store Launch', description: 'We handle the strict Apple approval process so you get published without any headaches.' }
  ];

  const benefits = [
    'Reach a massive audience of premium Apple users who actually spend money on their favorite mobile applications.',
    'Give your customers a perfectly smooth, beautiful experience whether they use a brand new iPhone or an older iPad.',
    'Instantly make your brand look incredibly professional with a clean design that Apple users naturally trust.',
    'Create highly profitable new revenue streams by easily selling digital products and monthly subscriptions right inside your app.'
  ];

  return (
    <ServicePageTemplate
      title="iPhone Application Development"
      metaTitle="iPhone App Development Services | Custom iOS Solutions"
      metaDescription="Get custom iPhone app development services from an experienced iOS app development company. We build secure, scalable, Swift-powered apps for businesses."
      description="Reach the world's most premium customers with a flawless mobile experience. We build incredibly fast, beautiful iOS apps that run perfectly on every single iPhone and iPad."
      capabilitiesTitle="Key Capabilities"
      capabilitiesDescription="The exact steps we take to design, build, and launch a premium iOS application that your customers will absolutely love."
      whyChooseTitle="Why build an iPhone app?"
      whyChooseDescription="We focus completely on building a highly premium application that puts your business directly in front of Apple's highest-paying customers."
      ctaTitle="Ready to launch on the App Store?"
      ctaDescription="Tell us exactly what your application needs to do, and we will code the perfect iOS platform to make it a reality."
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
