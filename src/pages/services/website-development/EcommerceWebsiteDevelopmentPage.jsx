
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { ShoppingCart, CreditCard, Package, TrendingUp, Search, ShieldCheck } from 'lucide-react';

const EcommerceWebsiteDevelopmentPage = () => {
  const features = [
    { icon: CreditCard, title: 'Payment Gateway', description: 'We connect safe payment systems so customers can easily buy using cards, UPI, or wallets.' },
    { icon: Package, title: 'Inventory Management', description: 'We set up live trackers so you always know exactly how much stock is left.' },
    { icon: ShoppingCart, title: 'Fast Checkouts', description: 'We build simple, fast checkouts that stop buyers from leaving their carts at the end.' },
    { icon: Search, title: 'Smart Search & Filters', description: 'We add smart search bars and filters so buyers find their exact product instantly.' },
    { icon: ShieldCheck, title: 'Maximum Security', description: 'We lock down your entire store to keep your customers\' payment details completely safe.' },
    { icon: TrendingUp, title: 'Order Tracking', description: 'We build clean dashboards so you and your buyers can track every single order easily.' }
  ];

  const benefits = [
    'Stop losing sales at the finish line with a fast checkout process that is incredibly easy to use.',
    'Easily manage thousands of products, update prices, and track your inventory in just a few clicks.',
    'Build instant trust with your buyers by offering completely secure, locked-down payment options.',
    'See exactly which products are making you the most profit with simple, clear daily sales reports.'
  ];

  return (
    <ServicePageTemplate
      title="Ecommerce Website Development"
      metaTitle="E-commerce Website Development Services | Custom Store Design"
      metaDescription="As a top e-commerce website development company, we provide custom online store development and WooCommerce solutions. Grow your sales with affordable services."
      description="Stop losing sales to bad design. We build fast, secure online stores that make buying incredibly easy for your customers and simple for you to manage."
      capabilitiesTitle="Key Capabilities"
      capabilitiesDescription="The exact tools we build into your online store to make buying frictionless, protect payments, and grow your daily sales."
      whyChooseTitle="Why choose our ecommerce services?"
      whyChooseDescription="We focus completely on building an online store that runs smoothly, protects your payments, and actually makes you money while you sleep."
      ctaTitle="Ready to start selling online?"
      ctaDescription="Tell us about your products, and we will build a digital storefront that turns your visitors into paying customers."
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
