
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { Fingerprint, BookOpen, Palette, Type, Image, Layers } from 'lucide-react';

const BrandingKitPage = () => {
  const features = [
    { icon: Fingerprint, title: 'Brand Identity', description: 'Cohesive visual systems built around your core identity.' },
    { icon: Palette, title: 'Color Palette', description: 'Curated color schemes that define your brand mood.' },
    { icon: Type, title: 'Typography System', description: 'Font selections and hierarchy for consistent communication.' },
    { icon: BookOpen, title: 'Brand Guidelines', description: 'Comprehensive rulebooks ensuring consistency everywhere.' },
    { icon: Image, title: 'Imagery Style', description: 'Defined visual language for photography and graphics.' },
    { icon: Layers, title: 'Asset Library', description: 'Ready-to-use brand assets for every touchpoint.' }
  ];

  const benefits = [
    'Ensure consistency across all communications',
    'Empower your team with clear brand rules',
    'Build a strong, recognizable identity',
    'Save time with ready-to-use assets'
  ];

  return (
    <ServicePageTemplate
      title="Branding Kit"
      metaTitle="Branding Kit Services | Custom Brand Identity Design"
      metaDescription="Create a strong brand with branding kit services. We deliver custom brand identity design, corporate branding, and complete branding solutions for businesses."
      description="Get a complete brand identity system — colors, typography, guidelines, and assets — for consistent, professional communication."
      heroImage="https://images.unsplash.com/photo-1561070791-2526d30994b5"
      features={features}
      benefits={benefits}
      slug="branding-kit"
      breadcrumbs={[
        { label: 'Services', path: '/#services' },
        { label: 'Branding', path: '/services/branding' }
      ]}
      backLink="/services/branding"
      backText="Back to Branding"
    />
  );
};

export default BrandingKitPage;
