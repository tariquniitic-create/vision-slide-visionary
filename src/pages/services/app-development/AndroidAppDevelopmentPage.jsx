
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { Smartphone, Code, Zap, ShieldCheck, RefreshCw, Layers } from 'lucide-react';

const AndroidAppDevelopmentPage = () => {
  const features = [
    { icon: Smartphone, title: 'Built for Android', description: 'We code your app specifically for Android so it feels incredibly natural and fast.' },
    { icon: Code, title: 'Clean Foundation', description: 'We write rock-solid code that makes adding new features incredibly easy in the future.' },
    { icon: Zap, title: 'Lightning Fast', description: 'We guarantee your app loads instantly and barely drains any battery on older phones.' },
    { icon: ShieldCheck, title: 'Maximum Security', description: 'We lock down your entire application to keep all user data and payments safe.' },
    { icon: RefreshCw, title: 'Play Store Launch', description: 'We handle the entire Google Play approval process so you get published without headaches.' },
    { icon: Layers, title: 'Built to Grow', description: 'We build a strong platform that easily handles thousands of new daily active users.' }
  ];

  const benefits = [
    'Gain instant access to billions of active Android users across the globe who are ready to download your product.',
    "Give your customers an incredibly rich experience by perfectly utilizing their phone's camera, GPS, and push notifications.",
    'Keep your users happy and highly engaged with an app that runs lightning fast on absolutely any Android device.',
    'Relax knowing our team will handle every single bug fix, software update, and technical issue long after your launch day.'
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
      whyChooseTitle="Why build an Android app?"
      whyChooseDescription="We focus entirely on building a flawless application that gets your business directly into the hands of the largest mobile market in the world."
      features={features}
      benefits={benefits}
      slug="android-app-development"
      breadcrumbs={[
        { label: 'Services', path: '/#services' },
        { label: 'App Development', path: '/services/app-development' }
      ]}
      backLink="/services/app-development"
      backText="Back to App Development"
      ctaTitle="Ready to launch on Android?"
      ctaDescription="Tell us about your idea, and we will build the exact application you need to dominate the Google Play Store."
    />
  );
};

export default AndroidAppDevelopmentPage;
