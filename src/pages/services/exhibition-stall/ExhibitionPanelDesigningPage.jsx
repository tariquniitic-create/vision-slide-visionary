
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { LayoutTemplate, Palette, Image, Layers, Eye, Compass } from 'lucide-react';

const ExhibitionPanelDesigningPage = () => {
  const features = [
    { icon: LayoutTemplate, title: 'Panel Layouts', description: 'Clear, engaging panel designs that inform.' },
    { icon: Palette, title: 'On-Brand Graphics', description: 'Visuals aligned with your brand identity.' },
    { icon: Image, title: 'Compelling Visuals', description: 'High-impact imagery and infographics.' },
    { icon: Layers, title: 'Modular Design', description: 'Flexible panels for various stall configurations.' },
    { icon: Compass, title: 'Creative Concepts', description: 'Innovative designs that capture attention.' },
    { icon: Eye, title: 'Visitor Engagement', description: 'Designs that draw and hold attention.' }
  ];

  const benefits = [
    'Communicate your message clearly',
    'Reinforce your brand on every panel',
    'Engage visitors with strong visuals',
    'Flexible designs for any stall'
  ];

  return (
    <ServicePageTemplate
      title="Exhibition Panel Designing"
      metaTitle="Exhibition Panel Design Services | Trade Show Panel Layout"
      metaDescription="As a top exhibition panel design company, we offer premium exhibition panel designing. Get custom exhibition panel design solutions to stand out at events."
      description="Design engaging, on-brand exhibition panels with compelling visuals that inform and attract visitors at your stall."
      heroImage="https://images.unsplash.com/photo-1540575467063-178a50c2df87"
      features={features}
      benefits={benefits}
      slug="exhibition-panel-designing"
      breadcrumbs={[
        { label: 'Services', path: '/#services' },
        { label: 'Exhibition Stall', path: '/services/exhibition-stall' }
      ]}
      backLink="/services/exhibition-stall"
      backText="Back to Exhibition Stall"
    />
  );
};

export default ExhibitionPanelDesigningPage;
