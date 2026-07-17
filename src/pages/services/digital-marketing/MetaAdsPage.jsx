
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { Target, Users, Zap, PieChart, Image as ImageIcon, Filter } from 'lucide-react';

const MetaAdsPage = () => {
  const features = [
    { icon: ImageIcon, title: 'Creative Optimization', description: 'We design scroll-stopping graphics and write sharp ad copy built specifically to get clicks.' },
    { icon: Users, title: 'Audience Targeting', description: 'We use data to put your products directly in front of the exact people most likely to buy them.' },
    { icon: Filter, title: 'Lookalike Audiences', description: 'We find new potential customers who share the exact same traits as your best existing buyers.' },
    { icon: Zap, title: 'Conversion Campaigns', description: 'We optimize your campaigns to focus strictly on real actions: purchases, lead forms, or app installs.' },
    { icon: Target, title: 'Retargeting Funnels', description: 'We show targeted follow-up ads to people who showed interest, bringing them back to buy.' },
    { icon: PieChart, title: 'A/B Testing', description: 'We constantly test different images and headlines to find the absolute cheapest way to get you sales.' }
  ];

  const benefits = [
    'Put your ads in front of highly specific buyers based on their interests and behaviors.',
    'Generate a steady stream of low-cost leads and scalable e-commerce sales.',
    'Build massive brand awareness using high-performing video and image ads.',
    'Bring back lost website visitors by targeting them with irresistible follow-up offers.'
  ];

  return (
    <ServicePageTemplate
      title="Meta Ads Management"
      metaTitle="Meta Ads Agency | Certified Facebook Ads Agency"
      metaDescription="Partner with an ROI-Focused Meta Advertising Agency. We deliver expert Facebook & Instagram Ads Management services to scale your leads, sales, and revenue."
      description="Run profitable ad campaigns across Facebook and Instagram. We build targeted social media ads that capture attention and turn casual scrollers into paying customers."
      heroImage="https://images.unsplash.com/photo-1563986768609-322da13575f3"
      features={features}
      benefits={benefits}
      capabilitiesTitle="Key Capabilities"
      capabilitiesDescription="The exact strategies we use to build high-converting ad campaigns, lower your acquisition costs, and scale your brand."
      whyTitle="Why choose our Meta Ads services?"
      whyDescription="We focus entirely on running campaigns that reduce your customer acquisition cost and get your products noticed by the right buyers."
      ctaTitle="Ready to scale your sales?"
      ctaDescription="Tell us what you want to sell, and we will build a custom ad strategy to help you reach your growth targets."
      slug="meta-ads"
      breadcrumbs={[
        { label: 'Services', path: '/#services' },
        { label: 'Digital Marketing', path: '/services/digital-marketing' }
      ]}
      backLink="/services/digital-marketing"
      backText="Back to Digital Marketing"
    />
  );
};

export default MetaAdsPage;
