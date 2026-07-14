
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { Printer, Copy, Maximize, Package, Tag, Scissors } from 'lucide-react';

const PrintingPage = () => {
  const features = [
    { icon: Printer, title: 'Offset Printing', description: 'High-volume, premium quality printing ideal for brochures, catalogs, and corporate materials.' },
    { icon: Copy, title: 'Digital Printing', description: 'Fast-turnaround, variable data printing perfect for short runs and personalized campaigns.' },
    { icon: Maximize, title: 'Large Format', description: 'Impactful banners, posters, and signage that capture attention from a distance.' },
    { icon: Package, title: 'Packaging Printing', description: 'Custom printed boxes and structural packaging that elevates your product presentation.' },
    { icon: Tag, title: 'Custom Labels', description: 'Durable, high-quality product labels with various finishes and adhesives.' },
    { icon: Scissors, title: 'Finishing Services', description: 'Premium touches including foil stamping, embossing, die-cutting, and specialized bindings.' }
  ];

  const benefits = [
    'Ensure uncompromised quality for all your physical brand assets',
    'Benefit from cost-efficient solutions tailored to your volume needs',
    'Meet tight deadlines with our quick turnaround capabilities',
    'Create tactile experiences that digital mediums cannot replicate'
  ];

  return (
    <ServicePageTemplate
      title="Printing Services"
      metaTitle="Professional Printing Services | Custom Business Printing"
      metaDescription="Get professional printing services for business and marketing needs. We offer custom, digital, offset, and commercial printing solutions with quality results."
      description="Bring your brand to life in the physical world with our comprehensive, high-quality professional printing solutions."
      heroImage="https://images.unsplash.com/photo-1699726913731-463ad5220ae5"
      features={features}
      benefits={benefits}
      slug="printing"
    />
  );
};

export default PrintingPage;
