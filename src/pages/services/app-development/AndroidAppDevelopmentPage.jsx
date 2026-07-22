
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { Smartphone, Code, Zap, ShieldCheck, RefreshCw, Layers } from 'lucide-react';

const AndroidAppDevelopmentPage = () => {
  const features = [
    { icon: Smartphone, title: 'Built for Android', description: 'High-performance apps built with Kotlin and Java for the full Android ecosystem.' },
    { icon: Code, title: 'Clean Foundation', description: 'Clean, maintainable code using MVVM and Jetpack components.' },
    { icon: Zap, title: 'Lightning Fast', description: 'Smooth, battery-efficient experiences across all Android devices.' },
    { icon: ShieldCheck, title: 'Maximum Security', description: 'Robust security practices to protect user data and transactions.' },
    { icon: RefreshCw, title: 'Play Store Deployment', description: 'End-to-end support for publishing and updating on Google Play.' },
    { icon: Layers, title: 'Scalable Solutions', description: 'Apps designed to grow with your user base and feature needs.' }
  ];

  const benefits = [
    'Reach billions of Android users worldwide',
    'Leverage native device capabilities for richer experiences',
    'Achieve top performance with platform-optimized code',
    'Maintain and scale with ongoing support'
  ];

  return (
    <ServicePageTemplate
      title="Android App Development"
      metaTitle="Android App Development Services | Mobile App Development"
      metaDescription="As a leading Android app development company, we deliver custom Android app development solutions. Scale your brand with expert mobile application design."
      description="Reach millions of users with a fast, powerful Android app. We build incredibly smooth applications that work flawlessly on every single Android device in the market."
      heroImage="https://images.unsplash.com/photo-1607252650355-f7fd0460ccdb"
      capabilitiesTitle="Key Capabilities"
      capabilitiesDescription="The exact tools we use to build, test, and launch a powerful Android application that your users will actually love."
      features={features}
      benefits={benefits}
      slug="android-app-development"
      breadcrumbs={[
        { label: 'Services', path: '/#services' },
        { label: 'App Development', path: '/services/app-development' }
      ]}
      backLink="/services/app-development"
      backText="Back to App Development"
    />
  );
};

export default AndroidAppDevelopmentPage;
