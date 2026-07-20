
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { ShoppingBag, BarChart, Smartphone, Globe, CreditCard, LayoutGrid } from 'lucide-react';

const ShopifyDevelopmentPage = () => {
  const features = [
    { icon: LayoutGrid, title: 'Custom Store Setup', description: 'We design and build your completely custom Shopify store to perfectly match your brand.' },
    { icon: CreditCard, title: 'Built-in Payment Processing', description: 'We connect trusted payment systems so your customers can check out quickly and safely.' },
    { icon: ShoppingBag, title: 'App Integration', description: 'We connect powerful third-party apps to handle your reviews, loyalty programs, and daily marketing.' },
    { icon: Globe, title: 'Multi-Channel Selling', description: 'We link your store directly to Facebook, Instagram, and Google to maximize your sales.' },
    { icon: Smartphone, title: 'Mobile Commerce Optimization', description: 'We guarantee your store looks perfect and functions flawlessly on every customer\'s mobile phone.' },
    { icon: BarChart, title: 'Advanced Analytics', description: 'We set up clear tracking dashboards so you see exactly what products are selling.' }
  ];

  const benefits = [
    'Get a completely secure, fast-loading store that never crashes, even on your biggest sale days.',
    'Manage all your products, customer orders, and shipping from one incredibly simple dashboard.',
    'Sell your products effortlessly across Facebook, Instagram, and Google at the exact same time.',
    'Build on a rock-solid platform that easily grows with you from your very first sale to your millionth.'
  ];

  return (
    <ServicePageTemplate
      title="Shopify Development"
      metaTitle="Shopify Website Development Services | eCommerce Experts"
      metaDescription="As a premier Shopify development company, we deliver custom Shopify website development & design services to scale your Shopify eCommerce website successfully."
      description="Stop losing sales to clunky websites. We build fast, beautiful Shopify stores that make buying incredibly easy and turn casual visitors into loyal customers."
      heroImage="https://images.unsplash.com/photo-1512428559087-560fa5ceab42"
      capabilitiesTitle="Key Capabilities"
      capabilitiesDescription="The exact features we build into your Shopify store to handle your inventory, process payments securely, and scale your daily sales."
      whyChooseTitle="Why build on Shopify?"
      whyChooseDescription="We focus entirely on building a highly profitable online store that is incredibly easy for you to manage every single day."
      ctaTitle="Ready to launch your store?"
      ctaDescription="Tell us about the products you sell, and we will build a custom Shopify store that turns your visitors into buyers."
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
