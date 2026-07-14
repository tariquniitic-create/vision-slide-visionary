
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { Share2, MessageCircle, Heart, Users, Camera, TrendingUp } from 'lucide-react';

const SocialMediaManagementPage = () => {
  const features = [
    { icon: Camera, title: 'Content Creation', description: 'High-quality, engaging visual and written content tailored specifically for each social platform.' },
    { icon: MessageCircle, title: 'Community Management', description: 'Active monitoring and responding to comments, messages, and mentions to foster brand loyalty.' },
    { icon: Heart, title: 'Social Listening', description: 'Tracking brand mentions and industry trends to capitalize on real-time engagement opportunities.' },
    { icon: TrendingUp, title: 'Analytics Reporting', description: 'Detailed insights into follower growth, engagement rates, and content performance.' },
    { icon: Users, title: 'Influencer Partnerships', description: 'Identifying and collaborating with relevant influencers to expand your brand\'s reach.' },
    { icon: Share2, title: 'Platform Strategy', description: 'Customized approaches for LinkedIn, Twitter, Instagram, TikTok, and Facebook based on your audience.' }
  ];

  const benefits = [
    'Build a loyal, engaged community around your brand',
    'Humanize your business and establish an authentic brand voice',
    'Increase brand awareness and organic reach across platforms',
    'Drive referral traffic and support overall SEO efforts'
  ];

  return (
    <ServicePageTemplate
      title="Social Media Management"
      metaTitle="Social Media Marketing Agency in India | Top Services"
      metaDescription="Looking for a social media marketing company in Ahmedabad? Grow your brand online with the best social media agency in India. Get custom strategies today!"
      description="Transform your social media presence into a powerful engine for brand growth, customer engagement, and community building."
      heroImage="https://images.unsplash.com/photo-1611162617474-5b21e879e113"
      features={features}
      benefits={benefits}
      slug="social-media-management"
      breadcrumbs={[
        { label: 'Services', path: '/#services' },
        { label: 'Digital Marketing', path: '/services/digital-marketing' }
      ]}
      backLink="/services/digital-marketing"
      backText="Back to Digital Marketing"
    />
  );
};

export default SocialMediaManagementPage;
