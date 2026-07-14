
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { FileText, Layout, Palette, Printer, Image, Eye } from 'lucide-react';

const BrochurePage = () => {
  const features = [
    { icon: FileText, title: 'Custom Brochures', description: 'Bi-fold, tri-fold, and multi-page printed brochures.' },
    { icon: Layout, title: 'Engaging Layouts', description: 'Clean designs that guide and inform readers.' },
    { icon: Palette, title: 'On-Brand Visuals', description: 'Designs aligned with your brand identity.' },
    { icon: Image, title: 'Quality Graphics', description: 'High-impact imagery and infographics.' },
    { icon: Printer, title: 'Premium Print', description: 'Crisp, vibrant printing on quality stock.' },
    { icon: Eye, title: 'Reader Engagement', description: 'Persuasive design that drives action.' }
  ];

  const benefits = [
    'Showcase offerings professionally in print',
    'Make a lasting tactile impression',
    'Communicate clearly with strong layouts',
    'Get premium print quality'
  ];

  return (
    <ServicePageTemplate
      title="Brochure"
      metaTitle="Brochure Printing Services | Custom Business Brochures"
      metaDescription="Get professional brochure printing services with custom designs and premium finishes. We print business, corporate, and marketing brochures with precision."
      description="Design and print compelling brochures that present your products and services with clarity and visual impact."
      heroImage="https://images.unsplash.com/photo-1542435503-956c469947f6"
      features={features}
      benefits={benefits}
      slug="brochure"
      breadcrumbs={[
        { label: 'Services', path: '/#services' },
        { label: 'Printing', path: '/services/printing' }
      ]}
      backLink="/services/printing"
      backText="Back to Printing"
    />
  );
};

export default BrochurePage;
