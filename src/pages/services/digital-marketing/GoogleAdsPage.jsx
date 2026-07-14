
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { MousePointerClick, Target, TrendingUp, ShoppingBag, Eye, BarChart } from 'lucide-react';

const GoogleAdsPage = () => {
  const features = [
    { icon: MousePointerClick, title: 'Search Ads', description: 'High-intent text advertisements that appear exactly when potential customers search for your offerings.' },
    { icon: Eye, title: 'Display Ads', description: 'Visually engaging banner ads across the Google Display Network to build brand awareness.' },
    { icon: ShoppingBag, title: 'Shopping Ads', description: 'Product-rich advertisements showcasing your inventory directly in search results for e-commerce.' },
    { icon: Target, title: 'Remarketing', description: 'Strategic campaigns targeting previous website visitors to bring them back and complete a conversion.' },
    { icon: TrendingUp, title: 'Conversion Tracking', description: 'Precise measurement of leads, calls, and sales to ensure every advertising dollar is accounted for.' },
    { icon: BarChart, title: 'Bid Optimization', description: 'Continuous A/B testing and bid adjustments to lower your Cost Per Acquisition (CPA).' }
  ];

  const benefits = [
    'Generate immediate, highly qualified traffic and leads',
    'Control your budget with precise targeting and bidding strategies',
    'Achieve measurable ROI with transparent conversion tracking',
    'Scale your campaigns quickly as your business grows'
  ];

  return (
    <ServicePageTemplate
      title="Google Ads Management"
      metaTitle="Best PPC Company in India | Top PPC Services in Ahmedabad"
      metaDescription="Maximize your ROI with a top Google PPC agency. As a trusted PPC management company in Ahmedabad, we provide expert pay per click services to grow your sales."
      description="Maximize your return on ad spend (ROAS) with expertly managed Google Ads campaigns that capture high-intent customers at the exact moment they are ready to buy."
      heroImage="https://images.unsplash.com/photo-1551288049-bebda4e38f71"
      features={features}
      benefits={benefits}
      slug="google-ads"
      breadcrumbs={[
        { label: 'Services', path: '/#services' },
        { label: 'Digital Marketing', path: '/services/digital-marketing' }
      ]}
      backLink="/services/digital-marketing"
      backText="Back to Digital Marketing"
    />
  );
};

export default GoogleAdsPage;
