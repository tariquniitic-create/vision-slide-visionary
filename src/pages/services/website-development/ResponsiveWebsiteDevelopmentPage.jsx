
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { Smartphone, Monitor, Maximize, Chrome as Browser, Touchpad, LayoutGrid } from 'lucide-react';

const ResponsiveWebsiteDevelopmentPage = () => {
  const features = [
    { icon: Smartphone, title: 'Mobile-First Design', description: 'Designing interfaces starting from mobile viewports to ensure core functionality is prioritized.' },
    { icon: Browser, title: 'Cross-Browser Compatibility', description: 'Consistent rendering across Chrome, Safari, Firefox, and Edge.' },
    { icon: LayoutGrid, title: 'Flexible Grid Layouts', description: 'Fluid CSS grids and flexbox architectures that adapt instantly to any screen size.' },
    { icon: Touchpad, title: 'Touch-Friendly Interfaces', description: 'Optimized button sizes, gesture support, and navigation for tablet and mobile users.' },
    { icon: Maximize, title: 'Adaptive Media', description: 'Images and videos that automatically scale and crop to fit the user\'s screen resolution.' },
    { icon: Monitor, title: 'Resolution Independence', description: 'Crisp vector graphics and typography that look sharp on high-density Retina displays.' }
  ];

  const benefits = [
    'Capture traffic from the growing majority of mobile web users',
    'Improve search engine rankings with Google\'s mobile-first indexing',
    'Provide a consistent brand experience across all devices',
    'Reduce development costs by maintaining a single codebase'
  ];

  return (
    <ServicePageTemplate
      title="Responsive Website Development"
      metaTitle="Responsive Web Development Services | Mobile-Friendly Design"
      metaDescription="Partner with a top responsive website design company for custom, SEO-friendly responsive website development. Get mobile-friendly solutions that drive growth."
      description="Ensure your digital presence looks and functions flawlessly on every device, from ultra-wide monitors to the smallest smartphones."
      heroImage="https://images.unsplash.com/photo-1522542550221-31fd19575a2d"
      features={features}
      benefits={benefits}
      slug="responsive-website-development"
      breadcrumbs={[
        { label: 'Services', path: '/#services' },
        { label: 'Website Development', path: '/services/website-development' }
      ]}
      backLink="/services/website-development"
      backText="Back to Website Development"
    />
  );
};

export default ResponsiveWebsiteDevelopmentPage;
