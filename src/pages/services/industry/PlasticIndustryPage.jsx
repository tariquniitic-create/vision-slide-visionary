
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { Factory, Boxes, Cpu, BarChart3, ShieldCheck, Workflow } from 'lucide-react';

const PlasticIndustryPage = () => {
  const features = [
    { icon: Factory, title: 'Production Systems', description: 'Software to streamline plastic manufacturing operations.' },
    { icon: Boxes, title: 'Inventory Control', description: 'Track raw materials and finished goods in real time.' },
    { icon: Cpu, title: 'Process Automation', description: 'Automate molding, extrusion, and quality workflows.' },
    { icon: BarChart3, title: 'Production Analytics', description: 'Insights into output, waste, and efficiency.' },
    { icon: ShieldCheck, title: 'Quality Assurance', description: 'Maintain consistent product standards.' },
    { icon: Workflow, title: 'Workflow Integration', description: 'Connect every stage of your production line.' }
  ];

  const benefits = [
    'Reduce material waste and production costs',
    'Real-time visibility across the plant floor',
    'Automate repetitive manufacturing tasks',
    'Scale operations with confidence'
  ];

  return (
    <ServicePageTemplate
      title="Plastic Industry"
      metaTitle="Digital Marketing for Plastic Industry & Specialized IT Services"
      metaDescription="Boost efficiency with plastic industry website development, software development, and digital marketing. Discover custom plastic manufacturing solutions today."
      description="Tailored digital solutions for the plastic manufacturing industry, optimizing production, inventory, and quality control."
      heroImage="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158"
      features={features}
      benefits={benefits}
      slug="plastic-industry"
      breadcrumbs={[
        { label: 'Services', path: '/#services' },
        { label: 'Industry Solutions', path: '/services/industry' }
      ]}
      backLink="/services/industry"
      backText="Back to Industry Solutions"
    />
  );
};

export default PlasticIndustryPage;
