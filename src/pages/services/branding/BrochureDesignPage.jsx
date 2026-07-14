
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { FileText, Layout, Palette, Printer, Image, Eye } from 'lucide-react';

const BrochureDesignPage = () => {
  const features = [
    { icon: FileText, title: 'Custom Brochures', description: 'Bi-fold, tri-fold, and multi-page designs tailored to you.' },
    { icon: Layout, title: 'Layout Design', description: 'Clean, engaging layouts that guide the reader.' },
    { icon: Palette, title: 'On-Brand Visuals', description: 'Designs that align perfectly with your brand identity.' },
    { icon: Image, title: 'Compelling Graphics', description: 'High-impact imagery and infographics that inform.' },
    { icon: Printer, title: 'Print-Ready Files', description: 'Properly formatted files ready for professional printing.' },
    { icon: Eye, title: 'Reader Engagement', description: 'Persuasive design that drives action.' }
  ];

  const benefits = [
    'Showcase your offerings professionally',
    'Make a lasting impression in print',
    'Communicate clearly with strong layouts',
    'Get print-ready files with no hassle'
  ];

  return (
    <ServicePageTemplate
      title="Brochure Design"
      metaTitle="Brochure Design Services | Custom Business Brochure Design"
      metaDescription="Get professional brochure design services for impactful marketing. We create custom business and corporate brochures that strengthen your brand."
      description="Design compelling, print-ready brochures that present your products and services with clarity and visual impact."
      heroImage="https://images.unsplash.com/photo-1542435503-956c469947f6"
      features={features}
      benefits={benefits}
      slug="brochure-design"
      breadcrumbs={[
        { label: 'Services', path: '/#services' },
        { label: 'Branding', path: '/services/branding' }
      ]}
      backLink="/services/branding"
      backText="Back to Branding"
    />
  );
};

export default BrochureDesignPage;
