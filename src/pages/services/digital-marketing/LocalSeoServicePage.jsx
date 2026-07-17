
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { MapPin, Star, Navigation, Building, Users, Search } from 'lucide-react';

const LocalSeoServicePage = () => {
  const features = [
    { icon: MapPin, title: 'Google My Business', description: 'We fully optimize and manage your profile so you secure the top spot in the local map pack.' },
    { icon: Building, title: 'Local Citations', description: 'We make sure your business name, address, and phone number are perfectly listed across trusted local sites.' },
    { icon: Navigation, title: 'Local Link Building', description: 'We get trusted local websites and news outlets to link back to you to prove your authority.' },
    { icon: Star, title: 'Review Management', description: 'We help you build a massive local reputation by generating real customer reviews and managing your responses.' },
    { icon: Search, title: 'Local Keyword Targeting', description: 'We optimize your website specifically for the exact local terms and "near me" searches your buyers use.' },
    { icon: Users, title: 'Community Engagement', description: 'We highlight your local events and partnerships to build neighborhood trust and drive actual foot traffic.' }
  ];

  const benefits = [
    'Claim the top spot on Google Maps and local search results.',
    'Bring a steady stream of ready-to-buy customers right to your front door.',
    'Build a massive local reputation with consistent five-star customer reviews.',
    'Catch local buyers exactly when they search for what you sell nearby.'
  ];

  return (
    <ServicePageTemplate
      title="Local SEO Services"
      metaTitle="Affordable Local SEO Services | Top Local SEO Agency"
      metaDescription="Boost your rankings with expert Google Business Profile optimization. Hire a local SEO consultant for custom multi-location & Google Maps SEO services."
      description="Capture customers right in your own city. We put your business at the top of local search results so nearby buyers find you before they find your competitors."
      heroImage="https://images.unsplash.com/photo-1524661135-423995f22d0b"
      features={features}
      benefits={benefits}
      slug="local-seo-service"
      capabilitiesTitle="Key Capabilities"
      capabilitiesDescription="The exact steps we take to put your business at the top of local search and Google Maps."
      whyChooseTitle="Why choose our Local SEO services?"
      whyChooseDescription="We focus on one thing: getting your business to the top of local search so you can capture more foot traffic and neighborhood sales"
      sectionTitle="Key Capabilities"
      sectionDescription="The exact steps we take to put your business at the top of local search and Google Maps."
      whyTitle="Why choose our Local SEO services?"
      whyDescription="We focus on one thing: getting your business to the top of local search so you can capture more foot traffic and neighborhood sales"
      ctaTitle="Ready to dominate your local market?"
      ctaDescription="Tell us about your business and we will show you exactly how to capture more local traffic today."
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
