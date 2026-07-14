
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { PenTool, Fingerprint, BookOpen, Box, Compass, Eye } from 'lucide-react';

const BrandingPage = () => {
  const features = [
    { icon: PenTool, title: 'Logo Design', description: 'Memorable, versatile logos that instantly communicate your brand values.' },
    { icon: Fingerprint, title: 'Brand Identity', description: 'Cohesive visual systems including typography, color palettes, and imagery styles.' },
    { icon: BookOpen, title: 'Brand Guidelines', description: 'Comprehensive rulebooks ensuring consistency across all internal and external communications.' },
    { icon: Box, title: 'Packaging Design', description: 'Eye-catching physical product packaging that stands out on the shelf and delights customers.' },
    { icon: Compass, title: 'Brand Strategy', description: 'Deep market positioning, messaging frameworks, and core value definition.' },
    { icon: Eye, title: 'Visual Communication', description: 'Consistent application of your brand across digital and print collateral.' }
  ];

  const benefits = [
    'Establish instant brand recognition in crowded markets',
    'Foster deep customer loyalty and emotional connection',
    'Clearly differentiate your business from competitors',
    'Command premium pricing through perceived brand value'
  ];

  return (
    <ServicePageTemplate
      title="Branding"
      metaTitle="Branding Services | Brand Identity & Strategy Experts"
      metaDescription="Build a memorable brand with professional branding services. We offer brand strategy, brand identity design, and complete branding solutions for businesses."
      description="Forge a powerful, memorable identity that resonates deeply with your target audience and sets you apart from the competition."
      heroImage="https://images.unsplash.com/photo-1495224814653-94f36c0a31ea"
      features={features}
      benefits={benefits}
      slug="branding"
    />
  );
};

export default BrandingPage;
