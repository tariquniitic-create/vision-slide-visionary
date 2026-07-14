
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { ShoppingCart, CreditCard, Package, TrendingUp, Search, ShieldCheck } from 'lucide-react';

const EcommerceWebsiteDevelopmentPage = () => {
  const features = [
    { icon: CreditCard, title: 'Payment Gateway Integration', description: 'Secure connections with Stripe, PayPal, and other leading processors for smooth checkouts.' },
    { icon: Package, title: 'Inventory Management', description: 'Real-time stock tracking, automated alerts, and seamless product catalog updates.' },
    { icon: ShoppingCart, title: 'Advanced Shopping Cart', description: 'Frictionless cart experiences with saved items, promo codes, and guest checkout options.' },
    { icon: Search, title: 'Product Search & Filtering', description: 'Robust search algorithms and faceted navigation to help customers find exact products instantly.' },
    { icon: ShieldCheck, title: 'PCI Compliance', description: 'Enterprise-grade security standards to protect sensitive customer and financial data.' },
    { icon: TrendingUp, title: 'Order Tracking & Analytics', description: 'Comprehensive dashboards for customers to track shipments and for admins to monitor sales.' }
  ];

  const benefits = [
    'Increase online sales with an optimized, frictionless checkout process',
    'Manage thousands of products efficiently with robust backend tools',
    'Build customer trust through secure, reliable payment processing',
    'Gain actionable insights from detailed purchasing analytics'
  ];

  return (
    <ServicePageTemplate
      title="Ecommerce Website Development"
      metaTitle="E-commerce Website Development Services | Custom Store Design"
      metaDescription="As a top e-commerce website development company, we provide custom online store development and WooCommerce solutions. Grow your sales with affordable services."
      description="Build a high-converting digital storefront. We develop secure, scalable ecommerce platforms designed to drive sales and streamline inventory management."
      heroImage="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d"
      features={features}
      benefits={benefits}
      slug="ecommerce-website-development"
      breadcrumbs={[
        { label: 'Services', path: '/#services' },
        { label: 'Website Development', path: '/services/website-development' }
      ]}
      backLink="/services/website-development"
      backText="Back to Website Development"
    />
  );
};

export default EcommerceWebsiteDevelopmentPage;
