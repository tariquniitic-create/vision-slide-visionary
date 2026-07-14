
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { ShoppingBag, BarChart, Smartphone, Globe, CreditCard, LayoutGrid } from 'lucide-react';

const ShopifyDevelopmentPage = () => {
  const features = [
    { icon: LayoutGrid, title: 'Custom Store Setup', description: 'Comprehensive configuration of your Shopify environment, including custom liquid theme development.' },
    { icon: CreditCard, title: 'Built-in Payment Processing', description: 'Seamless integration with Shopify Payments and alternative gateways for global transactions.' },
    { icon: ShoppingBag, title: 'App Marketplace Integration', description: 'Strategic implementation of third-party apps for marketing, reviews, and loyalty programs.' },
    { icon: Globe, title: 'Multi-Channel Selling', description: 'Connecting your store to Facebook, Instagram, Google, and POS systems for unified retail.' },
    { icon: Smartphone, title: 'Mobile Commerce Optimization', description: 'Ensuring your storefront provides a native-feeling shopping experience on mobile devices.' },
    { icon: BarChart, title: 'Advanced Analytics', description: 'Setup of deep tracking to monitor customer behavior, sales trends, and conversion rates.' }
  ];

  const benefits = [
    'Launch a reliable, secure store backed by enterprise-grade hosting',
    'Manage your entire retail operation from a single, intuitive dashboard',
    'Reach customers wherever they are through social and marketplace integrations',
    'Scale from your first sale to millions in revenue without changing platforms'
  ];

  return (
    <ServicePageTemplate
      title="Shopify Development"
      metaTitle="Shopify Website Development Services | eCommerce Experts"
      metaDescription="As a premier Shopify development company, we deliver custom Shopify website development & design services to scale your Shopify eCommerce website successfully."
      description="Launch, grow, and scale your retail business with our expert Shopify development services. We build high-performing stores designed to maximize conversions."
      heroImage="https://images.unsplash.com/photo-1512428559087-560fa5ceab42"
      features={features}
      benefits={benefits}
      slug="shopify-development"
      breadcrumbs={[
        { label: 'Services', path: '/#services' },
        { label: 'Website Development', path: '/services/website-development' }
      ]}
      backLink="/services/website-development"
      backText="Back to Website Development"
    />
  );
};

export default ShopifyDevelopmentPage;
