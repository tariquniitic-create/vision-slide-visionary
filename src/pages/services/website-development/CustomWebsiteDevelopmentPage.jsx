
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { Code, Palette, Settings, Star, Layers, Zap } from 'lucide-react';

const CustomWebsiteDevelopmentPage = () => {
  const features = [
    { icon: Palette, title: 'Bespoke Design', description: 'Unique, from-scratch visual designs that perfectly align with your brand identity and guidelines.' },
    { icon: Settings, title: 'Unique Functionality', description: 'Purpose-built features and tools designed specifically to solve your operational challenges.' },
    { icon: Code, title: 'Clean Codebase', description: 'Proprietary, well-documented code built without reliance on bloated third-party themes.' },
    { icon: Layers, title: 'API Integrations', description: 'Connecting your custom site with external software, CRM systems, and internal tools.' },
    { icon: Zap, title: 'Optimized Performance', description: 'Architecture built specifically for your use-case, removing unnecessary overhead.' },
    { icon: Star, title: 'Brand Alignment', description: 'Every pixel and interaction crafted to reinforce your market positioning.' }
  ];

  const benefits = [
    'Stand out from competitors using generic templates',
    'Own your platform entirely without recurring licensing fees',
    'Automate specific business processes with tailored tools',
    'Scale your infrastructure exactly how your business requires'
  ];

  return (
    <ServicePageTemplate
      title="Custom Website Development"
      metaTitle="Custom Website Development Services | Web Development Company"
      metaDescription="Partner with a professional custom website development company. We offer bespoke website development services and custom business website development to scale."
      description="Break free from templates. We engineer fully custom digital platforms tailored entirely to your specific operational needs and brand vision."
      heroImage="https://images.unsplash.com/photo-1498050108023-c5249f4df085"
      features={features}
      benefits={benefits}
      slug="custom-website-development"
      breadcrumbs={[
        { label: 'Services', path: '/#services' },
        { label: 'Website Development', path: '/services/website-development' }
      ]}
      backLink="/services/website-development"
      backText="Back to Website Development"
    />
  );
};

export default CustomWebsiteDevelopmentPage;
