
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { Maximize, Palette, Layers, Printer, Eye, Zap } from 'lucide-react';

const StandyPage = () => {
  const features = [
    { icon: Maximize, title: 'Standee Design', description: 'Eye-catching roll-up and standee displays.' },
    { icon: Palette, title: 'On-Brand Graphics', description: 'Designs aligned with your brand identity.' },
    { icon: Layers, title: 'Durable Materials', description: 'Sturdy, portable, and reusable stands.' },
    { icon: Printer, title: 'High-Res Print', description: 'Crisp, vibrant large-format printing.' },
    { icon: Zap, title: 'Quick Setup', description: 'Easy to assemble and transport.' },
    { icon: Eye, title: 'Maximum Visibility', description: 'Stand out at events and in-store.' }
  ];

  const benefits = [
    'Grab attention at events and stores',
    'Portable and reusable displays',
    'Reinforce your brand prominently',
    'Get fast, high-quality printing'
  ];

  return (
    <ServicePageTemplate
      title="Standy"
      metaTitle="Standee Printing Services | Custom Roll-Up Standee Design"
      metaDescription="Boost your brand with standee printing services. We offer custom roll-up, exhibition, indoor, outdoor, and event standee design and printing solutions."
      description="Design and print eye-catching standees and roll-up displays that grab attention at events, stores, and exhibitions."
      heroImage="https://images.unsplash.com/photo-1559223607-a43c990c692c"
      features={features}
      benefits={benefits}
      slug="standy"
      breadcrumbs={[
        { label: 'Services', path: '/#services' },
        { label: 'Printing', path: '/services/printing' }
      ]}
      backLink="/services/printing"
      backText="Back to Printing"
    />
  );
};

export default StandyPage;
