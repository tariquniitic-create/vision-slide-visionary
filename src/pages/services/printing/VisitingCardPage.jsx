
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { CreditCard, Palette, Layers, Sparkles, Printer, Eye } from 'lucide-react';

const VisitingCardPage = () => {
  const features = [
    { icon: CreditCard, title: 'Custom Visiting Cards', description: 'Professionally designed cards that make a strong impression.' },
    { icon: Palette, title: 'On-Brand Design', description: 'Cards aligned with your brand identity and style.' },
    { icon: Layers, title: 'Premium Stock', description: 'A range of paper weights and finishes to choose from.' },
    { icon: Sparkles, title: 'Special Finishes', description: 'Foil, embossing, and spot UV for a premium touch.' },
    { icon: Printer, title: 'High-Quality Print', description: 'Crisp, vibrant printing on every card.' },
    { icon: Eye, title: 'Memorable Impact', description: 'Designs that leave a lasting impression.' }
  ];

  const benefits = [
    'Make a professional first impression',
    'Reinforce your brand identity',
    'Choose from premium finishes',
    'Get fast, high-quality printing'
  ];

  return (
    <ServicePageTemplate
      title="Visiting Card"
      metaTitle="Visiting Card Printing Services | Custom Business Cards"
      metaDescription="Get premium visiting card printing services with custom business card design and printing. Create professional cards that leave a lasting impression."
      description="Design and print professional visiting cards with premium finishes that make a lasting impression."
      heroImage="https://images.unsplash.com/photo-1589330694653-ded6df03f754"
      features={features}
      benefits={benefits}
      slug="visiting-card"
      breadcrumbs={[
        { label: 'Services', path: '/#services' },
        { label: 'Printing', path: '/services/printing' }
      ]}
      backLink="/services/printing"
      backText="Back to Printing"
    />
  );
};

export default VisitingCardPage;
