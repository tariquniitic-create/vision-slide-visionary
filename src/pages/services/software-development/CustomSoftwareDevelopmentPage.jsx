
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { Code, Shield, Settings, Zap, LifeBuoy, Puzzle } from 'lucide-react';

const CustomSoftwareDevelopmentPage = () => {
  const features = [
    { icon: Settings, title: 'Requirement Analysis', description: 'Deep dives into your business processes to define exact technical specifications.' },
    { icon: Code, title: 'Custom Architecture', description: 'Bespoke system design tailored specifically to your operational workflows.' },
    { icon: Puzzle, title: 'Integration Capabilities', description: 'Seamless connections with your existing legacy systems and third-party APIs.' },
    { icon: Shield, title: 'Security-First Approach', description: 'Built-in security protocols to protect your proprietary data and user information.' },
    { icon: Zap, title: 'Optimized Performance', description: 'Lean, efficient code designed to execute complex tasks rapidly.' },
    { icon: LifeBuoy, title: 'Dedicated Support', description: 'Ongoing maintenance, updates, and technical assistance post-deployment.' }
  ];

  const benefits = [
    'Achieve a perfect fit for your unique business needs and workflows',
    'Gain a significant competitive advantage with proprietary technology',
    'Realize long-term cost savings by avoiding expensive licensing fees',
    'Maintain full control over your software\'s roadmap and features'
  ];

  return (
    <ServicePageTemplate
      title="Custom Software Development"
      metaTitle="Custom Software Development Services | Tailored Solutions"
      metaDescription="As a leading custom software development company, we build scalable custom software development solutions and custom business software development to help you grow."
      description="Solve complex business challenges with software built exclusively for you. We engineer tailored solutions that off-the-shelf products simply cannot match."
      heroImage="https://images.unsplash.com/photo-1555066931-4365d14bab8c"
      features={features}
      benefits={benefits}
      slug="custom-software-development"
      breadcrumbs={[
        { label: 'Services', path: '/#services' },
        { label: 'Software Development', path: '/services/software-development' }
      ]}
      backLink="/services/software-development"
      backText="Back to Software Development"
    />
  );
};

export default CustomSoftwareDevelopmentPage;
