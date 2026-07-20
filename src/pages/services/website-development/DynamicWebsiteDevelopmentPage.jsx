
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { Database, Users, RefreshCw, Layers, ShieldCheck, Cpu } from 'lucide-react';

const DynamicWebsiteDevelopmentPage = () => {
  const features = [
    { icon: Database, title: 'Database Integration', description: 'We connect powerful databases to safely store, manage, and instantly retrieve all your important business information.' },
    { icon: Users, title: 'User Authentication', description: 'We build secure login portals so you can easily control exactly what your users and employees can see.' },
    { icon: RefreshCw, title: 'Real-Time Updates', description: 'We ensure your dashboard updates instantly with live data without ever forcing your users to refresh the page.' },
    { icon: Layers, title: 'Scalable Architecture', description: 'We build a solid backend foundation that easily handles huge spikes in traffic as your business grows.' },
    { icon: ShieldCheck, title: 'Data Security', description: 'We build a solid backend foundation that easily handles huge spikes in traffic as your business grows.' },
    { icon: Cpu, title: 'Complex Logic Processing', description: 'We code entirely custom backend rules to automate the exact daily processes that keep your business moving.' }
  ];

  const benefits = [
    'Give every single user or employee a personalized dashboard tailored strictly to their needs.',
    'Easily manage massive amounts of data and run complex business operations without your site crashing.',
    'Update your text, images, and inventory instantly using a simple, custom-built admin portal.',
    'Add new features and handle huge spikes in traffic seamlessly as your company scales up.'
  ];

  return (
    <ServicePageTemplate
      title="Dynamic Website Development"
      metaTitle="Dynamic Website Development Company & Custom CMS Services"
      metaDescription="Hire dynamic website developers for custom CMS website development. We offer affordable dynamic website development services and business web solutions."
      description="Get a powerful web application built to run your business. We build secure, data-driven platforms that easily handle user logins, live updates, and massive amounts of daily traffic."
      heroImage="https://images.unsplash.com/photo-1555066931-4365d14bab8c"
      features={features}
      benefits={benefits}
      capabilitiesTitle="Key Capabilities"
      capabilitiesDescription="The exact backend features we build to ensure your custom web application runs smoothly, securely, and completely hands-free."
      whyChooseTitle="Why choose a dynamic website?"
      whyChooseDescription="We focus entirely on building powerful web platforms that automate your heavy lifting and make managing your daily business operations incredibly easy."
      ctaTitle="Ready to build your web platform?"
      ctaDescription="Tell us about the bottlenecks in your business, and we will build a custom dynamic website to solve them."
      slug="dynamic-website-development"
      breadcrumbs={[
        { label: 'Services', path: '/#services' },
        { label: 'Website Development', path: '/services/website-development' }
      ]}
      backLink="/services/website-development"
      backText="Back to Website Development"
    />
  );
};

export default DynamicWebsiteDevelopmentPage;
