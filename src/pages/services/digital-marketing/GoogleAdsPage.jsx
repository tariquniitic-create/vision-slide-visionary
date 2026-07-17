
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { MousePointerClick, Target, TrendingUp, ShoppingBag, Eye, BarChart } from 'lucide-react';

const GoogleAdsPage = () => {
  const features = [
    { icon: MousePointerClick, title: 'Search Ads', description: 'Text ads that put you at the very top of Google right when customers are searching.' },
    { icon: Eye, title: 'Display Ads', description: 'Catch attention with visual banner ads placed across popular websites to build massive brand awareness.' },
    { icon: ShoppingBag, title: 'Shopping Ads', description: 'Show your actual e-commerce products and prices directly in search results to drive instant sales.' },
    { icon: Target, title: 'Remarketing', description: 'Follow up with people who visited your site and bring them back to finish their purchase.' },
    { icon: TrendingUp, title: 'Conversion Tracking', description: 'Track every phone call, lead, and sale so you know exactly where your money goes.' },
    { icon: BarChart, title: 'Bid Optimization', description: 'We constantly adjust your daily bids and run tests to get you the cheapest leads possible.' }
  ];

  const benefits = [
    'Bring immediate, high-intent traffic and buyers to your website from day one.',
    'Maintain total control over your budget with smart, optimized bidding tactics.',
    'Track every conversion transparently so you see exactly how much profit you make.',
    'Scale your ad campaigns efficiently to match your business growth.'
  ];

  return (
    <ServicePageTemplate
      title="Google Ads Management"
      metaTitle="Best PPC Company in India | Top PPC Services in Ahmedabad"
      metaDescription="Maximize your ROI with a top Google PPC agency. As a trusted PPC management company in Ahmedabad, we provide expert pay per click services to grow your sales."
      description="Stop wasting money on bad clicks. We run highly targeted Google Ads campaigns that capture ready-to-buy customers exactly when they search for what you sell."
      heroImage="https://images.unsplash.com/photo-1551288049-bebda4e38f71"
      features={features}
      benefits={benefits}
      slug="google-ads"
      capabilitiesTitle="Key Capabilities"
      capabilitiesDescription="The exact campaign types and tracking methods we use to turn your ad budget into measurable revenue."
      whyChooseTitle="Why choose our Google Ads services?"
      whyDescription="We focus completely on building and managing campaigns that maximize your sales while keeping your cost per lead as low as possible."
      ctaTitle="Ready to scale your sales?"
      ctaDescription="Tell us what you want to achieve, and we will show you how targeted ads can grow your revenue quickly."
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
