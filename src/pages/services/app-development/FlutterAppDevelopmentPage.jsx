
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { Layers, Palette, Zap, Code, Smartphone, RefreshCw } from 'lucide-react';

const FlutterAppDevelopmentPage = () => {
  const features = [
    { icon: Layers, title: 'Single Codebase', description: 'One Flutter codebase for iOS, Android, web, and desktop.' },
    { icon: Palette, title: 'Beautiful UI', description: 'Expressive, pixel-perfect interfaces with rich widgets.' },
    { icon: Zap, title: 'Fast Rendering', description: 'High-performance apps powered by the Dart engine.' },
    { icon: Code, title: 'Clean Architecture', description: 'Scalable, maintainable code with modern patterns.' },
    { icon: RefreshCw, title: 'Hot Reload', description: 'Rapid development with instant code-to-screen updates.' },
    { icon: Smartphone, title: 'Native Performance', description: 'Compiled to native code for smooth experiences.' }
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
      description="Create beautiful, high-performance cross-platform apps with Flutter from a single codebase that runs everywhere."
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
