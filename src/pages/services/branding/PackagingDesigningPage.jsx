
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { Box, Palette, Sparkles, Eye, Leaf, Award } from 'lucide-react';

const PackagingDesigningPage = () => {
  const features = [
    { icon: Box, title: 'Product Packaging', description: 'Eye-catching packaging that stands out on the shelf.' },
    { icon: Palette, title: 'On-Brand Design', description: 'Packaging aligned with your brand identity.' },
    { icon: Sparkles, title: 'Creative Concepts', description: 'Innovative designs that delight customers.' },
    { icon: Leaf, title: 'Sustainable Options', description: 'Eco-friendly packaging solutions available.' },
    { icon: Eye, title: 'Shelf Appeal', description: 'Designs engineered to grab attention and convert.' },
    { icon: Award, title: 'Premium Finish', description: 'Quality finishes that elevate perceived value.' }
  ];

  const benefits = [
    'Stand out on crowded shelves',
    'Boost perceived product value',
    'Delight customers with great unboxing',
    'Reinforce your brand at every touchpoint'
  ];

  return (
    <ServicePageTemplate
      title="Packaging Designing"
      metaTitle="Packaging Design Services | Custom Product Packaging"
      metaDescription="Enhance your brand with custom packaging design services. We create creative product packaging that attracts customers and strengthens brand identity."
      description="Create eye-catching, on-brand product packaging that stands out on the shelf and delights your customers."
      heroImage="https://images.unsplash.com/photo-1607344645866-009c320b63e0"
      features={features}
      benefits={benefits}
      slug="packaging-designing"
      breadcrumbs={[
        { label: 'Services', path: '/#services' },
        { label: 'Branding', path: '/services/branding' }
      ]}
      backLink="/services/branding"
      backText="Back to Branding"
    />
  );
};

export default PackagingDesigningPage;
