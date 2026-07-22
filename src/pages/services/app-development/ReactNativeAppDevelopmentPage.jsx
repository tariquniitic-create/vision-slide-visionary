
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { Layers, Code, Zap, RefreshCw, Smartphone, GitBranch } from 'lucide-react';

const ReactNativeAppDevelopmentPage = () => {
  const features = [
    { icon: Layers, title: 'Two Apps in One', description: 'We write one clean piece of code that builds both your iOS and Android applications.' },
    { icon: Code, title: 'Faster Building', description: 'We use smart coding blocks to build and launch your mobile application much more quickly.' },
    { icon: Zap, title: 'Incredible Speed', description: 'Your users get a blazing fast experience that feels completely natural on any smartphone.' },
    { icon: RefreshCw, title: 'Quick Updates', description: 'We can easily push fresh features and live bug fixes to your users incredibly fast.' },
    { icon: Smartphone, title: 'Perfect Design', description: 'We design screens that look exactly like the premium native apps your customers already trust.' },
    { icon: GitBranch, title: 'Massive Savings', description: 'Save a huge part of your development budget by building one app instead of two.' }
  ];

  const benefits = [
    'Launch your application on Apple and Google Play on the exact same day to reach every potential customer instantly.',
    'Save thousands of dollars and months of waiting by paying for one single development team instead of two.',
    'Give all your customers an incredibly fast, premium experience that feels exactly like a high-end native app.',
    'Easily push out fresh new features and immediate bug fixes to every single user across both platforms instantly.'
  ];

  return (
    <ServicePageTemplate
      title="React Native App Development"
      metaTitle="React Native App Development Services | Custom Mobile Apps"
      metaDescription="Choose a React Native app development company for custom, scalable mobile apps. We deliver affordable React Native app development services for businesses."
      description="Launch on both Apple and Android at the exact same time. We build powerful, high-speed mobile applications that run flawlessly on every device while saving you serious money."
      heroImage="https://images.unsplash.com/photo-1633356122544-f134324a6cee"
      features={features}
      benefits={benefits}
      capabilitiesTitle="Key Capabilities"
      capabilitiesDescription="The exact methods we use to build one single, powerful application that perfectly dominates both major app stores."
      whyChooseTitle="Why choose React Native?"
      whyChooseDescription="We focus completely on getting your business onto both major app stores at the exact same time without burning through your entire development budget."
      ctaTitle="Ready to launch your app?"
      ctaDescription="Tell us about your idea, and we will build the exact cross-platform application you need to reach every user."
      slug="react-native-app-development"
      breadcrumbs={[
        { label: 'Services', path: '/#services' },
        { label: 'App Development', path: '/services/app-development' }
      ]}
      backLink="/services/app-development"
      backText="Back to App Development"
    />
  );
};

export default ReactNativeAppDevelopmentPage;
