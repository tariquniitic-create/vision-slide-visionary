import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { Share2, MessageCircle, Heart, Users, Camera, TrendingUp } from 'lucide-react';

const SocialMediaManagementPage = () => {
  const features = [
    { icon: Camera, title: 'Content Creation', description: 'We design bold graphics and write sharp posts built specifically to grab attention online.' },
    { icon: MessageCircle, title: 'Community Management', description: 'We actively reply to comments and direct messages to turn followers into loyal fans.' },
    { icon: Heart, title: 'Social Listening', description: 'We track conversations about your industry to jump on trends and find new opportunities.' },
    { icon: TrendingUp, title: 'Analytics Reporting', description: 'We track your follower growth and post performance with simple reports you actually understand.' },
    { icon: Users, title: 'Influencer Partnerships', description: 'We team up with trusted creators to put your brand in front of new audiences.' },
    { icon: Share2, title: 'Platform Strategy', description: 'We build targeted growth plans for Instagram, LinkedIn, Facebook, and TikTok to maximize reach.' }
  ];

  const benefits = [
    'Build a highly loyal and active community that trusts your brand.',
    'Give your business a real human voice that customers naturally connect with.',
    'Massively increase your brand awareness and organic reach across every platform.',
    'Drive consistent referral traffic directly back to your website and sales pages.'
  ];

  return (
    <ServicePageTemplate
      title="Social Media Management"
      metaTitle="Social Media Marketing Agency in India | Top Services"
      metaDescription="Looking for a social media marketing company in Ahmedabad? Grow your brand online with the best social media agency in India. Get custom strategies today!"
      description="Stop posting into the void. We build active social media profiles that grab attention, grow a loyal following, and turn casual scrollers into paying customers."
      heroImage="https://images.unsplash.com/photo-1611162617474-5b21e879e113"
      features={features}
      benefits={benefits}
      slug="social-media-management"
      capabilitiesTitle="Key Capabilities"
      capabilitiesDescription="The exact strategies we use to grow your audience, increase engagement, and build absolute trust online."
      whyChooseTitle="Why choose our Social Media Management?"
      whyChooseDescription="We focus completely on building active, profitable social profiles that grow your audience and protect your brand reputation online."
      breadcrumbs={[
        { label: 'Services', path: '/#services' },
        { label: 'Digital Marketing', path: '/services/digital-marketing' }
      ]}
      ctaTitle="Ready to grow your audience?"
      ctaDescription="Tell us about your brand and we will show you exactly how to build a massive following online."
      backLink="/services/digital-marketing"
      backText="Back to Digital Marketing"
    />
  );
};

export default SocialMediaManagementPage;
