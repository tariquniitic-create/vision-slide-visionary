
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { LayoutTemplate, Hammer, Building, MousePointerClick, Flag, XSquare } from 'lucide-react';

const ExhibitionStallPage = () => {
  const features = [
    { icon: LayoutTemplate, title: 'Design & Concept', description: 'Innovative 3D spatial designs that maximize flow, engagement, and brand impact.' },
    { icon: Hammer, title: 'Custom Fabrication', description: 'High-quality construction using premium materials for a polished, professional finish.' },
    { icon: Building, title: 'On-site Installation', description: 'Seamless logistics and expert setup by our dedicated installation teams.' },
    { icon: MousePointerClick, title: 'Interactive Elements', description: 'Integration of screens, AR/VR, and interactive touchpoints to engage visitors.' },
    { icon: Flag, title: 'Branding Integration', description: 'Flawless execution of your brand identity across all structural and visual elements.' },
    { icon: XSquare, title: 'Dismantling & Storage', description: 'Hassle-free teardown and secure storage options for multi-show campaigns.' }
  ];

  const benefits = [
    'Command attention and dominate presence at major industry events',
    'Create immersive environments that drive high-quality lead generation',
    'Facilitate meaningful face-to-face customer engagement',
    'Ensure a stress-free exhibition experience from concept to teardown'
  ];

  return (
    <ServicePageTemplate
      title="Exhibition Stall Design"
      metaTitle="Exhibition Stall Design Services | Custom Booth Design"
      metaDescription="Get exhibition stall design services with custom booth design and fabrication. We create modular trade show stalls that maximize brand visibility."
      description="Dominate your next trade show with custom-designed, immersive exhibition stalls that attract visitors and generate leads."
      heroImage="https://images.unsplash.com/photo-1703757658365-1d84c9705c66"
      features={features}
      benefits={benefits}
      slug="exhibition-stall"
    />
  );
};

export default ExhibitionStallPage;
