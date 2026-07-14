
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { Factory, Store, HeartPulse, Landmark, GraduationCap, Truck } from 'lucide-react';

const IndustryPage = () => {
  const features = [
    { icon: Factory, title: 'Manufacturing', description: 'Digital transformation solutions optimizing supply chains and production floor efficiency.' },
    { icon: Store, title: 'Retail & E-commerce', description: 'Omnichannel experiences bridging the gap between physical stores and digital shopping.' },
    { icon: HeartPulse, title: 'Healthcare', description: 'Secure, compliant patient portals and telemedicine applications prioritizing data privacy.' },
    { icon: Landmark, title: 'Finance & Fintech', description: 'Robust, highly secure financial platforms and intuitive banking interfaces.' },
    { icon: GraduationCap, title: 'Education', description: 'Engaging e-learning platforms and scalable student management systems.' },
    { icon: Truck, title: 'Logistics', description: 'Real-time tracking dashboards and complex route optimization software.' }
  ];

  const benefits = [
    'Leverage deep, specialized industry expertise for your specific sector',
    'Ensure strict compliance with industry regulations and security standards',
    'Streamline complex operational workflows to increase efficiency',
    'Deploy specialized solutions that generic software cannot match'
  ];

  return (
    <ServicePageTemplate
      title="Industry Solutions"
      metaTitle="Digital Solutions for Industries | Business Tech Solutions"
      metaDescription="We deliver industry-specific software development and digital transformation services for industries. Get custom business software solutions to scale today."
      description="Specialized digital solutions engineered specifically for the unique regulatory and operational demands of your sector."
      heroImage="https://images.unsplash.com/photo-1610891015188-5369212db097"
      features={features}
      benefits={benefits}
      slug="industry"
    />
  );
};

export default IndustryPage;
