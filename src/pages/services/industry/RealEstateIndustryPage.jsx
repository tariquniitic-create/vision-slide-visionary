
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { Building2, Home, Key, BarChart3, Users, Workflow } from 'lucide-react';

const RealEstateIndustryPage = () => {
  const features = [
    { icon: Building2, title: 'Property Management', description: 'Manage listings, units, and portfolios.' },
    { icon: Users, title: 'Lead & CRM', description: 'Capture, nurture, and convert buyer leads.' },
    { icon: Key, title: 'Sales & Bookings', description: 'Streamline bookings and unit allocation.' },
    { icon: Home, title: 'Virtual Showcases', description: 'Immersive property tours and galleries.' },
    { icon: BarChart3, title: 'Sales Analytics', description: 'Track performance and revenue insights.' },
    { icon: Workflow, title: 'Process Automation', description: 'Automate paperwork and follow-ups.' }
  ];

  const benefits = [
    'Centralize property and client data',
    'Convert more leads into sales',
    'Streamline bookings and documentation',
    'Data-driven sales decisions'
  ];

  return (
    <ServicePageTemplate
      title="Real Estate Industry"
      metaTitle="Real Estate Website Development & Custom IT Solutions"
      metaDescription="Scale your property business with custom real estate software development, app development, and targeted real estate digital marketing services that drive leads."
      description="Comprehensive real estate software for property management, CRM, bookings, and sales analytics."
      heroImage="https://images.unsplash.com/photo-1560518883-ce09059eeffa"
      features={features}
      benefits={benefits}
      slug="real-estate-industry"
      breadcrumbs={[
        { label: 'Services', path: '/#services' },
        { label: 'Industry Solutions', path: '/services/industry' }
      ]}
      backLink="/services/industry"
      backText="Back to Industry Solutions"
    />
  );
};

export default RealEstateIndustryPage;
