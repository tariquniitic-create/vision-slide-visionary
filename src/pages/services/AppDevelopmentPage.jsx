
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { Smartphone, MonitorSmartphone, Layers, Palette, ArrowUpCircle, Wrench as Tool } from 'lucide-react';

const AppDevelopmentPage = () => {
  const features = [
    { icon: Smartphone, title: 'iOS Development', description: 'Native Swift applications optimized for the complete Apple ecosystem.' },
    { icon: MonitorSmartphone, title: 'Android Development', description: 'High-performance native Android apps built with Kotlin and modern architectural patterns.' },
    { icon: Layers, title: 'Cross-platform', description: 'Cost-effective solutions using React Native or Flutter without compromising on performance.' },
    { icon: Palette, title: 'UI/UX Design', description: 'Intuitive, gesture-driven interfaces that users love to interact with.' },
    { icon: ArrowUpCircle, title: 'App Store Optimization', description: 'Strategic metadata and asset optimization to improve visibility and download rates.' },
    { icon: Tool, title: 'App Maintenance', description: 'Regular updates, bug fixes, and feature enhancements to keep your app relevant.' }
  ];

  const benefits = [
    'Increase direct user engagement through personalized push notifications',
    'Expand your market reach to millions of mobile users globally',
    'Create new revenue streams with in-app purchases and subscriptions',
    'Build stronger customer loyalty with a dedicated mobile presence'
  ];

  return (
    <ServicePageTemplate
      title="App Development"
      metaTitle="Mobile App Development Services | Custom App Development Company"
      metaDescription="Partner with a mobile application development company for Android and iOS app development. We offer custom mobile app development services built to scale."
      description="Engage your audience wherever they are with intuitive, high-performance mobile applications for iOS and Android platforms."
      heroImage="https://images.unsplash.com/photo-1648134859182-98df6e93ef58"
      features={features}
      benefits={benefits}
      slug="app-development"
    />
  );
};

export default AppDevelopmentPage;
