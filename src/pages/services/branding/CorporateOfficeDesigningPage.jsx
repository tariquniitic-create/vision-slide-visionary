
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { Building2, Layout, Palette, Lightbulb, Ruler, Eye } from 'lucide-react';

const CorporateOfficeDesigningPage = () => {
  const features = [
    { icon: Building2, title: 'Office Space Design', description: 'Functional, inspiring workplace layouts.' },
    { icon: Palette, title: 'Brand Integration', description: 'Interiors that reflect your brand identity.' },
    { icon: Layout, title: 'Space Planning', description: 'Efficient use of space for productivity and flow.' },
    { icon: Lightbulb, title: 'Lighting & Ambience', description: 'Thoughtful lighting that enhances the environment.' },
    { icon: Ruler, title: 'Custom Solutions', description: 'Tailored designs to fit your team and culture.' },
    { icon: Eye, title: 'Visual Identity', description: 'Cohesive aesthetics across the entire workspace.' }
  ];

  const benefits = [
    'Create an inspiring, productive workplace',
    'Reinforce your brand in physical space',
    'Optimize space for efficiency and comfort',
    'Impress clients and attract talent'
  ];

  return (
    <ServicePageTemplate
      title="Corporate Office Designing"
      metaTitle="Corporate Office Designing Services | Interior Experts"
      metaDescription="Transform your workspace with corporate office designing services. We create functional office interiors, modern layouts, and professional office spaces."
      description="Transform your workspace into a branded, functional, and inspiring environment that boosts productivity and impresses visitors."
      heroImage="https://images.unsplash.com/photo-1497366216548-37526070297c"
      features={features}
      benefits={benefits}
      slug="corporate-office-designing"
      breadcrumbs={[
        { label: 'Services', path: '/#services' },
        { label: 'Branding', path: '/services/branding' }
      ]}
      backLink="/services/branding"
      backText="Back to Branding"
    />
  );
};

export default CorporateOfficeDesigningPage;
