
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { Target, Users, Zap, PieChart, Image as ImageIcon, Filter } from 'lucide-react';

const MetaAdsPage = () => {
  const features = [
    { icon: ImageIcon, title: 'Creative Optimization', description: 'Designing scroll-stopping ad creatives and compelling copy that drives high click-through rates.' },
    { icon: Users, title: 'Audience Targeting', description: 'Leveraging Meta\'s powerful demographic, interest, and behavioral data to reach your ideal customers.' },
    { icon: Filter, title: 'Lookalike Audiences', description: 'Finding new potential customers who share similar characteristics with your best existing clients.' },
    { icon: Zap, title: 'Conversion Campaigns', description: 'Structuring campaigns specifically designed to drive purchases, lead form fills, or app installs.' },
    { icon: Target, title: 'Retargeting Funnels', description: 'Multi-stage ad sequences that nurture prospects from initial awareness to final conversion.' },
    { icon: PieChart, title: 'A/B Testing', description: 'Rigorous testing of audiences, creatives, and offers to continuously improve campaign performance.' }
  ];

  const benefits = [
    'Reach highly specific demographic segments with precision',
    'Generate cost-effective leads and e-commerce sales',
    'Build massive brand awareness through visual storytelling',
    'Re-engage lost website visitors with compelling offers'
  ];

  return (
    <ServicePageTemplate
      title="Meta Ads Management"
      metaTitle="Meta Ads Agency | Certified Facebook Ads Agency"
      metaDescription="Partner with an ROI-Focused Meta Advertising Agency. We deliver expert Facebook & Instagram Ads Management services to scale your leads, sales, and revenue."
      description="Harness the unparalleled targeting capabilities of Facebook and Instagram to scale your business with high-converting paid social campaigns."
      heroImage="https://images.unsplash.com/photo-1563986768609-322da13575f3"
      features={features}
      benefits={benefits}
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
