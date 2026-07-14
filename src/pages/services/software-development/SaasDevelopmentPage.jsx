
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { Cloud, Users, RefreshCw, Lock, CreditCard, Globe } from 'lucide-react';

const SaasDevelopmentPage = () => {
  const features = [
    { icon: Cloud, title: 'Cloud Infrastructure', description: 'Robust hosting setups on AWS, Azure, or GCP for maximum uptime and reliability.' },
    { icon: Users, title: 'Multi-Tenancy Architecture', description: 'Secure data isolation allowing multiple clients to use the same application instance.' },
    { icon: RefreshCw, title: 'Automatic Updates', description: 'Seamless deployment pipelines ensuring all users always have the latest features.' },
    { icon: Globe, title: 'Global Scalability', description: 'Distributed systems designed to serve users worldwide with minimal latency.' },
    { icon: CreditCard, title: 'Subscription Management', description: 'Integrated billing systems for handling recurring payments and tiered pricing plans.' },
    { icon: Lock, title: 'Data Security & Compliance', description: 'Adherence to industry standards (GDPR, HIPAA) to protect tenant data.' }
  ];

  const benefits = [
    'Lower upfront costs for your customers, driving faster adoption',
    'Eliminate manual maintenance with centralized, automatic updates',
    'Provide global accessibility from any device with an internet connection',
    'Build a predictable, recurring revenue model for your business'
  ];

  return (
    <ServicePageTemplate
      title="SaaS Development"
      metaTitle="SaaS Development Services | Custom SaaS Development Company"
      metaDescription="Build secure products with a custom SaaS application development company. We offer cloud-based SaaS software development and enterprise-grade solutions."
      description="Build scalable, secure Software-as-a-Service platforms. We develop cloud-based solutions designed for high availability and recurring revenue generation."
      heroImage="https://images.unsplash.com/photo-1451187580459-43490279c0fa"
      features={features}
      benefits={benefits}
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
