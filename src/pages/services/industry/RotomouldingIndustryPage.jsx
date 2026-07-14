
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { Factory, RotateCw, Gauge, BarChart3, ShieldCheck, Workflow } from 'lucide-react';

const RotomouldingIndustryPage = () => {
  const features = [
    { icon: RotateCw, title: 'Rotomoulding ERP', description: 'Manage cyclic molding processes end to end.' },
    { icon: Gauge, title: 'Cycle Monitoring', description: 'Track heating, cooling, and rotation cycles.' },
    { icon: Factory, title: 'Plant Management', description: 'Centralize machine and resource scheduling.' },
    { icon: BarChart3, title: 'Output Analytics', description: 'Measure yield, defects, and throughput.' },
    { icon: ShieldCheck, title: 'Quality Control', description: 'Ensure consistent wall thickness and finish.' },
    { icon: Workflow, title: 'Process Tracking', description: 'Trace every product through its lifecycle.' }
  ];

  const benefits = [
    'Optimize molding cycle efficiency',
    'Reduce defects and rework',
    'Centralize plant operations',
    'Improve product consistency'
  ];

  return (
    <ServicePageTemplate
      title="Rotomoulding Industry"
      metaTitle="Digital Solutions for Rotomoulding Industry | Rotational Moulding"
      metaDescription="Streamline production with advanced rotomoulding industry services. We deliver custom rotomoulding manufacturing solutions tailored to your business needs."
      description="Specialized software solutions for the rotomoulding industry to manage cycles, quality, and plant operations."
      heroImage="https://images.unsplash.com/photo-1565008447742-97f6f38c985c"
      features={features}
      benefits={benefits}
      slug="rotomoulding-industry"
      breadcrumbs={[
        { label: 'Services', path: '/#services' },
        { label: 'Industry Solutions', path: '/services/industry' }
      ]}
      backLink="/services/industry"
      backText="Back to Industry Solutions"
    />
  );
};

export default RotomouldingIndustryPage;
