
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { Smartphone, Code, Zap, ShieldCheck, RefreshCw, Layers } from 'lucide-react';

const AndroidAppDevelopmentPage = () => {
  const features = [
    { icon: Smartphone, title: 'Native Android Apps', description: 'High-performance apps built with Kotlin and Java for the full Android ecosystem.' },
    { icon: Code, title: 'Modern Architecture', description: 'Clean, maintainable code using MVVM and Jetpack components.' },
    { icon: Zap, title: 'Optimized Performance', description: 'Smooth, battery-efficient experiences across all Android devices.' },
    { icon: ShieldCheck, title: 'Secure Development', description: 'Robust security practices to protect user data and transactions.' },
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
      description="Build powerful, native Android applications with Kotlin and Java, optimized for performance across the entire Android ecosystem."
      heroImage="https://images.unsplash.com/photo-1607252650355-f7fd0460ccdb"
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
