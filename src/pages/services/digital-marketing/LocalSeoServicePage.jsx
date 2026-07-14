
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { MapPin, Star, Navigation, Building, Users, Search } from 'lucide-react';

const LocalSeoServicePage = () => {
  const features = [
    { icon: MapPin, title: 'Google My Business', description: 'Complete optimization and management of your GMB profile to dominate the local map pack.' },
    { icon: Building, title: 'Local Citations', description: 'Consistent NAP (Name, Address, Phone) syndication across top-tier local directories and aggregators.' },
    { icon: Navigation, title: 'Local Link Building', description: 'Securing relevant backlinks from local businesses, news outlets, and community organizations.' },
    { icon: Star, title: 'Review Management', description: 'Strategies to generate authentic customer reviews and professional responses to build local trust.' },
    { icon: Search, title: 'Local Keyword Targeting', description: 'Optimizing your website content for geo-specific search queries and "near me" searches.' },
    { icon: Users, title: 'Community Engagement', description: 'Leveraging local events and sponsorships to boost local relevance and brand awareness.' }
  ];

  const benefits = [
    'Dominate local search results and Google Maps listings',
    'Drive highly targeted foot traffic to your physical locations',
    'Build a strong, trustworthy reputation within your community',
    'Capture high-intent customers searching for immediate solutions nearby'
  ];

  return (
    <ServicePageTemplate
      title="Local SEO Services"
      metaTitle="Affordable Local SEO Services | Top Local SEO Agency"
      metaDescription="Boost your rankings with expert Google Business Profile optimization. Hire a local SEO consultant for custom multi-location & Google Maps SEO services."
      description="Connect with customers right in your neighborhood. Our Local SEO strategies ensure your business is the top choice when locals search for your services."
      heroImage="https://images.unsplash.com/photo-1524661135-423995f22d0b"
      features={features}
      benefits={benefits}
      slug="local-seo-service"
      breadcrumbs={[
        { label: 'Services', path: '/#services' },
        { label: 'Digital Marketing', path: '/services/digital-marketing' }
      ]}
      backLink="/services/digital-marketing"
      backText="Back to Digital Marketing"
    />
  );
};

export default LocalSeoServicePage;
