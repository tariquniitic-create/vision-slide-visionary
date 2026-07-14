
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { Printer, Maximize, Layers, Palette, ShieldCheck, Eye } from 'lucide-react';

const ExhibitionPanelPrintingPage = () => {
  const features = [
    { icon: Printer, title: 'High-Res Printing', description: 'Crisp, vibrant large-format panel printing.' },
    { icon: Maximize, title: 'Large Format', description: 'Big, bold panels that capture attention.' },
    { icon: Layers, title: 'Durable Materials', description: 'Sturdy substrates built to last through events.' },
    { icon: Palette, title: 'Color Accuracy', description: 'True-to-brand colors on every print.' },
    { icon: ShieldCheck, title: 'Premium Finish', description: 'Lamination and protective finishes available.' },
    { icon: Eye, title: 'Visual Impact', description: 'Prints engineered to be seen and remembered.' }
  ];

  const benefits = [
    'Get vivid, true-to-brand prints',
    'Durable panels for repeated use',
    'Maximum visibility at events',
    'Premium finishes for a polished look'
  ];

  return (
    <ServicePageTemplate
      title="Exhibition Panel Printing"
      metaTitle="Exhibition Panel Printing Services | Custom Display Panels"
      metaDescription="Get custom exhibition panel printing and trade show panel printing services. Elevate your booth with high-quality exhibition graphics printing solutions."
      description="High-resolution, large-format printing for exhibition panels with accurate colors and durable, premium finishes."
      heroImage="https://images.unsplash.com/photo-1611532736597-de2d4265fba3"
      features={features}
      benefits={benefits}
      slug="exhibition-panel-printing"
      breadcrumbs={[
        { label: 'Services', path: '/#services' },
        { label: 'Exhibition Stall', path: '/services/exhibition-stall' }
      ]}
      backLink="/services/exhibition-stall"
      backText="Back to Exhibition Stall"
    />
  );
};

export default ExhibitionPanelPrintingPage;
