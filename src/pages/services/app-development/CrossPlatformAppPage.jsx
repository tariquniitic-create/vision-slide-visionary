
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { Layers, Smartphone, Zap, GitBranch, RefreshCw, Globe } from 'lucide-react';

const CrossPlatformAppPage = () => {
  const features = [
    { icon: Layers, title: 'Unified Codebase', description: 'Build once and deploy across iOS and Android effortlessly.' },
    { icon: Smartphone, title: 'Consistent UX', description: 'Uniform experience and branding across all platforms.' },
    { icon: Zap, title: 'Optimized Performance', description: 'Smooth, responsive apps with native integrations.' },
    { icon: GitBranch, title: 'Faster Time-to-Market', description: 'Launch on all platforms simultaneously and faster.' },
    { icon: RefreshCw, title: 'Easy Maintenance', description: 'Update once and roll out everywhere at once.' },
    { icon: Globe, title: 'Wider Reach', description: 'Engage users on every device with a single product.' }
  ];

  const benefits = [
    'Reduce cost and effort with shared code',
    'Reach the largest possible audience',
    'Maintain consistency across all platforms',
    'Get to market faster with unified development'
  ];

  return (
    <ServicePageTemplate
      title="Cross Platform App Development"
      metaTitle="Cross Platform App Development Services | Mobile Apps"
      metaDescription="Hire a cross platform app development company to build custom, scalable mobile apps. We deliver hybrid and multi-platform app development services."
      description="Reach every user with cross-platform apps that share a single codebase while delivering a native experience on each device."
      heroImage="https://images.unsplash.com/photo-1526498460520-4c246339dccb"
      features={features}
      benefits={benefits}
      slug="cross-platform-app"
      breadcrumbs={[
        { label: 'Services', path: '/#services' },
        { label: 'App Development', path: '/services/app-development' }
      ]}
      backLink="/services/app-development"
      backText="Back to App Development"
    />
  );
};

export default CrossPlatformAppPage;
