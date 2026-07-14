
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { LayoutTemplate, Box, Eye, Compass, Palette, Sparkles } from 'lucide-react';

const ExhibitionStallDesigningPage = () => {
  const features = [
    { icon: Box, title: '3D Stall Concepts', description: 'Immersive 3D designs that maximize flow and impact.' },
    { icon: LayoutTemplate, title: 'Spatial Planning', description: 'Smart layouts that engage and guide visitors.' },
    { icon: Palette, title: 'Brand Integration', description: 'Designs that flawlessly reflect your brand.' },
    { icon: Compass, title: 'Creative Direction', description: 'Innovative concepts that stand out at any event.' },
    { icon: Sparkles, title: 'Detailed Renders', description: 'Photorealistic 3D visualizations before build.' },
    { icon: Eye, title: 'Maximum Impact', description: 'Designs engineered to attract footfall.' }
  ];

  const benefits = [
    'Visualize your stall before fabrication',
    'Maximize engagement with smart layouts',
    'Reinforce your brand in 3D space',
    'Stand out at major industry events'
  ];

  return (
    <ServicePageTemplate
      title="3D Exhibition Stall Designing"
      metaTitle="3D Exhibition Stall Design | 3D Booth Design Services"
      metaDescription="Get premium 3D exhibition stall designing services. We craft custom 3D exhibition booth design solutions to make your brand stand out at every trade show."
      description="Create immersive, photorealistic 3D exhibition stall designs that maximize engagement and brand impact before fabrication."
      heroImage="https://images.unsplash.com/photo-1591115765373-5207764f72e7"
      features={features}
      benefits={benefits}
      slug="3d-exhibition-stall-designing"
      breadcrumbs={[
        { label: 'Services', path: '/#services' },
        { label: 'Exhibition Stall', path: '/services/exhibition-stall' }
      ]}
      backLink="/services/exhibition-stall"
      backText="Back to Exhibition Stall"
    />
  );
};

export default ExhibitionStallDesigningPage;
