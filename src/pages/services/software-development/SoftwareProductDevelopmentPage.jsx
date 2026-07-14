
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { Rocket, Target, Layers, Users, RefreshCw, Zap } from 'lucide-react';

const SoftwareProductDevelopmentPage = () => {
  const features = [
    { icon: Target, title: 'Market Research & Strategy', description: 'In-depth analysis to ensure your product meets real market demands and user needs.' },
    { icon: Rocket, title: 'MVP Development', description: 'Rapid prototyping and development of Minimum Viable Products to test core assumptions quickly.' },
    { icon: Layers, title: 'Scalable Architecture', description: 'Future-proof technical foundations designed to handle rapid user growth and feature expansion.' },
    { icon: Users, title: 'User-Centric Design', description: 'Intuitive UI/UX that drives engagement, retention, and positive user experiences.' },
    { icon: RefreshCw, title: 'Continuous Improvement', description: 'Agile development cycles allowing for iterative updates based on user feedback.' },
    { icon: Zap, title: 'High Performance', description: 'Optimized codebases ensuring fast load times and smooth interactions under heavy load.' }
  ];

  const benefits = [
    'Accelerate your time-to-market with focused, agile development sprints',
    'Reduce development risk by validating concepts early with an MVP',
    'Maximize user satisfaction through continuous feedback integration',
    'Gain a competitive advantage with a polished, high-performing product'
  ];

  return (
    <ServicePageTemplate
      title="Software Product Development"
      metaTitle="Software Product Development Services | End-to-End Solutions"
      metaDescription="Looking for a software product development company? Get custom software product development and MVP services to build, scale, and launch enterprise solutions."
      description="Turn your innovative ideas into market-ready software products. We guide you from initial concept through development, launch, and beyond."
      heroImage="https://images.unsplash.com/photo-1551288049-bebda4e38f71"
      features={features}
      benefits={benefits}
      slug="software-product-development"
      breadcrumbs={[
        { label: 'Services', path: '/#services' },
        { label: 'Software Development', path: '/services/software-development' }
      ]}
      backLink="/services/software-development"
      backText="Back to Software Development"
    />
  );
};

export default SoftwareProductDevelopmentPage;
