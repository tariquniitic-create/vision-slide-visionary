import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { Cloud, Users, RefreshCw, Lock, CreditCard, Globe } from 'lucide-react';

const SaasDevelopmentPage = () => {
  const features = [
    { icon: Cloud, title: 'Reliable Cloud Hosting', description: 'We put your software on the best cloud servers so it never goes offline.' },
    { icon: Users, title: 'Secure User Accounts', description: 'We keep every single user account completely separate so their private data stays safe.' },
    { icon: RefreshCw, title: 'Instant Updates', description: 'We push new features and bug fixes to all your users instantly without downtime.' },
    { icon: Globe, title: 'Massive Scalability', description: 'We build a system that stays lightning fast even when thousands log in daily.' },
    { icon: CreditCard, title: 'Automated Billing', description: 'We set up automatic billing so you collect monthly subscription payments without doing anything.' },
    { icon: Lock, title: 'Ironclad Security', description: 'We lock down your platform to protect customer data and meet strict legal standards.' }
  ];

  const benefits = [
    'Make it incredibly easy for thousands of users to sign up and start paying you instantly without huge upfront costs.',
    'Stop worrying about manual maintenance and push new features or bug fixes to every single user at the exact same time.',
    'Let your customers log in and use your software smoothly from absolutely anywhere, on any laptop or phone in the world.',
    'Build a predictable, reliable business that brings in fresh cash every single month without you constantly chasing new sales.'
  ];

  return (
    <ServicePageTemplate
      title="SaaS Development"
      metaTitle="SaaS Development Services | Custom SaaS Development Company"
      metaDescription="Build secure products with a custom SaaS application development company. We offer cloud-based SaaS software development and enterprise-grade solutions."
      description="Build a software product that makes you money every single month. We build fast, completely secure cloud platforms designed strictly to generate recurring revenue without ever crashing."
      heroImage="https://images.unsplash.com/photo-1451187580459-43490279c0fa"
      features={features}
      benefits={benefits}
      capabilitiesTitle="Key Capabilities"
      capabilitiesDescription="The exact features we build into your SaaS product to handle thousands of users, process monthly payments, and keep data safe."
      whyChooseTitle="Why build a SaaS product?"
      whyChooseDescription="We focus completely on building a rock-solid platform that users actually love, so you can build a business that makes money while you sleep."
      ctaTitle="Ready to launch your SaaS?"
      ctaDescription="Tell us about your software idea, and we will build the exact platform you need to start getting monthly paying users."
      slug="saas-development"
      breadcrumbs={[
        { label: 'Services', path: '/#services' },
        { label: 'Software Development', path: '/services/software-development' }
      ]}
      backLink="/services/software-development"
      backText="Back to Software Development"
    />
  );
};

export default SaasDevelopmentPage;