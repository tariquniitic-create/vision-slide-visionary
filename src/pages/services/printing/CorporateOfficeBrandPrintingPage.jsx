
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { Building2, Palette, Layers, Printer, Eye, Award } from 'lucide-react';

const CorporateOfficeBrandPrintingPage = () => {
  const features = [
    { icon: Building2, title: 'Office Branding', description: 'Wall graphics, signage, and decor for your workspace.' },
    { icon: Palette, title: 'Brand Consistency', description: 'Cohesive branding across the entire office.' },
    { icon: Layers, title: 'Diverse Materials', description: 'Vinyl, acrylic, foam, and more for every surface.' },
    { icon: Printer, title: 'Large Format Print', description: 'High-resolution prints for walls and glass.' },
    { icon: Award, title: 'Professional Finish', description: 'Premium installation and finishing quality.' },
    { icon: Eye, title: 'Visual Impact', description: 'Spaces that impress clients and inspire teams.' }
  ];

  const benefits = [
    'Reinforce your brand in physical space',
    'Impress clients and visitors',
    'Boost team pride and morale',
    'Get professional installation'
  ];

  return (
    <ServicePageTemplate
      title="Corporate Office Brand Printing"
      metaTitle="Corporate Office Brand Printing | Office Branding Services"
      metaDescription="Get corporate branding printing services, office signage, wall graphics, and custom office branding solutions to create a professional workspace."
      description="Brand your workspace with high-quality office signage, wall graphics, and printed decor that impress and inspire."
      heroImage="https://images.unsplash.com/photo-1497366811353-6870744d04b2"
      features={features}
      benefits={benefits}
      slug="corporate-office-brand-printing"
      breadcrumbs={[
        { label: 'Services', path: '/#services' },
        { label: 'Printing', path: '/services/printing' }
      ]}
      backLink="/services/printing"
      backText="Back to Printing"
    />
  );
};

export default CorporateOfficeBrandPrintingPage;
