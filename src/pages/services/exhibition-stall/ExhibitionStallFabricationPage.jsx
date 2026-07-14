
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { Hammer, Building, Wrench, Box, ShieldCheck, Truck } from 'lucide-react';

const ExhibitionStallFabricationPage = () => {
  const features = [
    { icon: Hammer, title: 'Custom Fabrication', description: 'High-quality construction with premium materials.' },
    { icon: Box, title: '3D-to-Real Build', description: 'Turning your 3D design into a flawless physical stall.' },
    { icon: Wrench, title: 'Skilled Craftsmanship', description: 'Expert teams delivering polished, professional finishes.' },
    { icon: Building, title: 'On-site Installation', description: 'Seamless logistics and expert setup.' },
    { icon: ShieldCheck, title: 'Quality Assurance', description: 'Rigorous checks for safety and durability.' },
    { icon: Truck, title: 'Logistics & Teardown', description: 'Hassle-free transport, setup, and dismantling.' }
  ];

  const benefits = [
    'Bring your 3D design to life with precision',
    'Premium materials and flawless finishes',
    'Stress-free installation and teardown',
    'Reliable quality for major events'
  ];

  return (
    <ServicePageTemplate
      title="3D Exhibition Stall Fabrication"
      metaTitle="3D Exhibition Stall Fabrication Services | Custom Design"
      metaDescription="Get expert 3D exhibition stall design and custom exhibition stall fabrication. As a premier exhibition booth fabrication company, we deliver impactful setups."
      description="Turn your 3D stall designs into reality with premium fabrication, expert installation, and end-to-end logistics."
      heroImage="https://images.unsplash.com/photo-1505373877841-8d25f7d46678"
      features={features}
      benefits={benefits}
      slug="3d-exhibition-stall-fabrication"
      breadcrumbs={[
        { label: 'Services', path: '/#services' },
        { label: 'Exhibition Stall', path: '/services/exhibition-stall' }
      ]}
      backLink="/services/exhibition-stall"
      backText="Back to Exhibition Stall"
    />
  );
};

export default ExhibitionStallFabricationPage;
