
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { FlaskConical, Beaker, ShieldCheck, BarChart3, ClipboardList, Workflow } from 'lucide-react';

const ChemicalIndustryPage = () => {
  const features = [
    { icon: FlaskConical, title: 'Formula Management', description: 'Manage recipes, batches, and compositions.' },
    { icon: Beaker, title: 'Batch Processing', description: 'Track production batches with full traceability.' },
    { icon: ShieldCheck, title: 'Compliance & Safety', description: 'Meet regulatory and safety standards.' },
    { icon: ClipboardList, title: 'Inventory & Storage', description: 'Manage hazardous materials safely.' },
    { icon: BarChart3, title: 'Quality Analytics', description: 'Monitor purity, yield, and consistency.' },
    { icon: Workflow, title: 'Process Automation', description: 'Automate complex chemical workflows.' }
  ];

  const benefits = [
    'Ensure regulatory compliance',
    'Full batch traceability',
    'Safe handling of materials',
    'Consistent product quality'
  ];

  return (
    <ServicePageTemplate
      title="Chemical Industry"
      metaTitle="Digital Solutions for Chemical Industry | Premium IT Solutions"
      metaDescription="Boost your market reach with chemical industry website development, software development, and digital marketing. Transform your brand with custom IT solutions."
      description="Robust digital solutions for the chemical industry covering formulas, batch processing, compliance, and safety."
      heroImage="https://images.unsplash.com/photo-1532187863486-abf9dbad1b69"
      features={features}
      benefits={benefits}
      slug="chemical-industry"
      breadcrumbs={[
        { label: 'Services', path: '/#services' },
        { label: 'Industry Solutions', path: '/services/industry' }
      ]}
      backLink="/services/industry"
      backText="Back to Industry Solutions"
    />
  );
};

export default ChemicalIndustryPage;
