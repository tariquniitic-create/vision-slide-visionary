
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { Smartphone, MonitorSmartphone, Layers, Palette, ArrowUpCircle, Wrench as Tool } from 'lucide-react';

const AppDevelopmentPage = () => {
  const features = [
    { icon: Smartphone, title: 'iOS Development', description: "We build premium, lightning-fast Apple apps that work flawlessly on every single iPhone and iPad." },
    { icon: MonitorSmartphone, title: 'Android Development', description: "We code incredibly powerful Android apps designed to run perfectly on thousands of different devices." },
    { icon: Layers, title: 'Cross-Platform Apps', description: "Save your budget with one powerful app that runs perfectly on both Apple and Android." },
    { icon: Palette, title: 'UI/UX Design', description: "We design incredibly clean, simple screens so your users know exactly what to do instantly" },
    { icon: ArrowUpCircle, title: 'App Store Optimization', description: "We help your app rank much higher so more users easily find and download it." },
    { icon: Tool, title: 'App Maintenance', description: "We handle all the bug fixes, daily support, and fresh updates long after you launch." }
  ];

  const benefits = [
    "Send direct messages straight to your customers' lock screens to instantly boost your daily sales and engagement.",
    "Put your entire business directly into the pockets of millions of potential users across the globe.",
    "Create entirely new ways to make money by offering exclusive in-app purchases or simple monthly subscriptions.",
    "Build massive brand loyalty by giving your customers an incredibly fast, premium experience they actually enjoy using."
  ];

  return (
    <ServicePageTemplate
      title="App Development"
      metaTitle="Mobile App Development Services | Custom App Development Company"
      metaDescription="Partner with a mobile application development company for Android and iOS app development. We offer custom mobile app development services built to scale."
      description="Your business needs a mobile app that actually gets downloaded and used every single day. We build incredibly fast, beautiful apps for both iOS and Android that put your brand right in your customers' pockets."
      heroImage="https://images.unsplash.com/photo-1648134859182-98df6e93ef58"
      features={features}
      benefits={benefits}
      capabilitiesTitle="App Development Capabilities"
      capabilitiesDescription="The exact ways we design, build, and launch mobile apps that your users will actually love interacting with on a daily basis."
      whyChooseTitle="Why build a mobile app?"
      whyChooseDescription="We focus completely on building a highly addictive mobile experience that keeps your customers engaged, buying, and interacting with your brand every single day."
      ctaTitle="Ready to launch your app?"
      ctaDescription="Tell us about your vision, and we will build the exact mobile application you need to dominate your market."
      slug="app-development"
    />
  );
};

export default AppDevelopmentPage;
