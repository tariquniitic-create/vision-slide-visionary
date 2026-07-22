
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { Layers, Code, Zap, RefreshCw, Smartphone, GitBranch } from 'lucide-react';

const ReactNativeAppDevelopmentPage = () => {
  const features = [
    { icon: Layers, title: 'Cross-Platform', description: 'A single React Native codebase for both iOS and Android.' },
    { icon: Code, title: 'Reusable Components', description: 'Modular architecture for faster, maintainable development.' },
    { icon: Zap, title: 'Near-Native Performance', description: 'Smooth, responsive apps with native module integration.' },
    { icon: RefreshCw, title: 'Fast Iterations', description: 'Hot reloading for rapid development and quick updates.' },
    { icon: Smartphone, title: 'Native Look & Feel', description: 'Platform-specific UI that feels at home on every device.' },
    { icon: GitBranch, title: 'Cost Efficiency', description: 'Lower costs by sharing logic across platforms.' }
  ];

  const benefits = [
    'Launch on iOS and Android simultaneously',
    'Reduce development time and cost with shared code',
    'Deliver native-quality performance and UX',
    'Iterate quickly with a vibrant ecosystem'
  ];

  return (
    <ServicePageTemplate
      title="React Native App Development"
      metaTitle="React Native App Development Services | Custom Mobile Apps"
      metaDescription="Choose a React Native app development company for custom, scalable mobile apps. We deliver affordable React Native app development services for businesses."
      description="Launch on both Apple and Android at the exact same time. We build powerful, high-speed mobile applications that run flawlessly on every device while saving you serious money."
      heroImage="https://images.unsplash.com/photo-1633356122544-f134324a6cee"
      features={features}
      benefits={benefits}
      slug="react-native-app-development"
      breadcrumbs={[
        { label: 'Services', path: '/#services' },
        { label: 'App Development', path: '/services/app-development' }
      ]}
      backLink="/services/app-development"
      backText="Back to App Development"
    />
  );
};

export default ReactNativeAppDevelopmentPage;
