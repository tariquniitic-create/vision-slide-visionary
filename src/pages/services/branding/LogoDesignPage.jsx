
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { PenTool, Sparkles, Layers, Palette, Eye, Award } from 'lucide-react';

const LogoDesignPage = () => {
  const features = [
    { icon: PenTool, title: 'Custom Logo Design', description: 'Unique, hand-crafted logos tailored to your brand personality.' },
    { icon: Sparkles, title: 'Concept Exploration', description: 'Multiple creative directions to find the perfect mark.' },
    { icon: Layers, title: 'Versatile Formats', description: 'Scalable vector files for print, web, and all media.' },
    { icon: Palette, title: 'Color Variations', description: 'Full color, monochrome, and reversed versions included.' },
    { icon: Eye, title: 'Memorable Identity', description: 'Distinctive designs that leave a lasting impression.' },
    { icon: Award, title: 'Brand Alignment', description: 'Logos that authentically reflect your values and vision.' }
  ];

  const benefits = [
    'Make a strong first impression with a professional mark',
    'Build instant brand recognition',
    'Get a versatile logo that works everywhere',
    'Stand out from the competition'
  ];

  return (
    <ServicePageTemplate
      title="Logo Design"
      metaTitle="Logo Design Services | Custom & Professional Logo Design"
      metaDescription="Get professional logo design services from a creative logo design company. We create custom business logos that build a strong and memorable brand identity."
      description="Craft a memorable, versatile logo that instantly communicates your brand values and sets you apart."
      heroImage="https://images.unsplash.com/photo-1626785774573-4b799315345d"
      features={features}
      benefits={benefits}
      slug="logo-design"
      breadcrumbs={[
        { label: 'Services', path: '/#services' },
        { label: 'Branding', path: '/services/branding' }
      ]}
      backLink="/services/branding"
      backText="Back to Branding"
    />
  );
};

export default LogoDesignPage;
