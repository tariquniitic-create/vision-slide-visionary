
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { Zap, Shield, DollarSign, Search, FileCode, MonitorSmartphone } from 'lucide-react';

const StaticWebsiteDevelopmentPage = () => {
  const features = [
    { icon: Zap, title: 'Lightning Fast Loading', description: 'Pre-rendered HTML files ensure near-instant page loads, improving user experience and retention.' },
    { icon: Search, title: 'SEO Optimized', description: 'Clean code structure and fast loading times give static sites a natural advantage in search rankings.' },
    { icon: Shield, title: 'Maximum Security', description: 'With no database to hack and no server-side scripts to exploit, static sites are highly secure.' },
    { icon: DollarSign, title: 'Cost-Effective Hosting', description: 'Requires minimal server resources, allowing for inexpensive or even free hosting solutions.' },
    { icon: FileCode, title: 'Clean Architecture', description: 'Built with modern HTML5, CSS3, and JavaScript without bloated frameworks or plugins.' },
    { icon: MonitorSmartphone, title: 'Fully Responsive', description: 'Flawless presentation across all devices, from desktop monitors to mobile phones.' }
  ];

  const benefits = [
    'Deploy quickly with streamlined development cycles',
    'Reduce ongoing maintenance and server costs',
    'Provide visitors with instant access to your content',
    'Eliminate database-related vulnerabilities and downtime'
  ];

  return (
    <ServicePageTemplate
      title="Static Website Development"
      metaTitle="Custom Static Website Development Services | Hire Experts"
      metaDescription="Looking for an affordable static website design company? We deliver professional, secure, and fast static business website development to grow your brand."
      description="Deliver your message with speed and security. Ideal for portfolios, corporate brochures, and landing pages that require fast performance and minimal maintenance."
      heroImage="https://images.unsplash.com/photo-1517694712202-14dd9538aa97"
      features={features}
      benefits={benefits}
      slug="static-website-development"
      breadcrumbs={[
        { label: 'Services', path: '/#services' },
        { label: 'Website Development', path: '/services/website-development' }
      ]}
      backLink="/services/website-development"
      backText="Back to Website Development"
    />
  );
};

export default StaticWebsiteDevelopmentPage;
