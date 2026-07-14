
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { Maximize, Palette, Layers, Printer, Eye, Sparkles } from 'lucide-react';

const BannerPage = () => {
  const features = [
    { icon: Maximize, title: 'Large Format Banners', description: 'Impactful banners that capture attention from afar.' },
    { icon: Palette, title: 'Bold Designs', description: 'Striking graphics aligned with your brand.' },
    { icon: Layers, title: 'Durable Materials', description: 'Indoor and weather-resistant outdoor options.' },
    { icon: Printer, title: 'High-Res Print', description: 'Vivid, sharp printing at any size.' },
    { icon: Sparkles, title: 'Custom Finishes', description: 'Eyelets, hemming, and mounting options.' },
    { icon: Eye, title: 'Maximum Impact', description: 'Designs engineered to be seen.' }
  ];

  const benefits = [
    'Capture attention at any distance',
    'Built for indoor and outdoor use',
    'Reinforce your brand boldly',
    'Get vivid, high-quality printing'
  ];

  return (
    <ServicePageTemplate
      title="Banner"
      metaTitle="Banner Printing Services | Custom Vinyl & Event Banners"
      metaDescription="Get custom banner printing services for events and promotions. We offer vinyl, large format, and outdoor banner design and printing with premium quality."
      description="Design and print bold, high-impact banners for indoor and outdoor use that capture attention and promote your brand."
      heroImage="https://images.unsplash.com/photo-1591197172062-c718f82aba20"
      features={features}
      benefits={benefits}
      slug="banner"
      breadcrumbs={[
        { label: 'Services', path: '/#services' },
        { label: 'Printing', path: '/services/printing' }
      ]}
      backLink="/services/printing"
      backText="Back to Printing"
    />
  );
};

export default BannerPage;
