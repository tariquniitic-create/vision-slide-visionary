
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { Nfc, Smartphone, Zap, Palette, Share2, Eye } from 'lucide-react';

const NfcVisitingCardPage = () => {
  const features = [
    { icon: Nfc, title: 'Smart NFC Cards', description: 'Tap-to-share digital contact cards with embedded NFC chips.' },
    { icon: Smartphone, title: 'Instant Sharing', description: 'Share contact details with a single tap on any phone.' },
    { icon: Share2, title: 'Digital Profile', description: 'Link to your website, socials, and portfolio instantly.' },
    { icon: Palette, title: 'Custom Design', description: 'Sleek, branded cards that reflect your identity.' },
    { icon: Zap, title: 'No App Needed', description: 'Works instantly without any app installation.' },
    { icon: Eye, title: 'Modern Impression', description: 'Stand out with cutting-edge networking technology.' }
  ];

  const benefits = [
    'Network smarter with tap-to-share technology',
    'Update your details anytime, no reprinting',
    'Impress with a modern, eco-friendly card',
    'Link all your digital presence in one tap'
  ];

  return (
    <ServicePageTemplate
      title="NFC Visiting Card"
      metaTitle="NFC Visiting Cards | Smart Digital Business Card Printing"
      metaDescription="Upgrade networking with custom NFC visiting cards. We offer smart NFC business card design, printing, and contactless digital business card solutions."
      description="Modern, tap-to-share NFC visiting cards that instantly connect people to your digital profile — no app required."
      heroImage="https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1"
      features={features}
      benefits={benefits}
      slug="nfc-visiting-card"
      breadcrumbs={[
        { label: 'Services', path: '/#services' },
        { label: 'Printing', path: '/services/printing' }
      ]}
      backLink="/services/printing"
      backText="Back to Printing"
    />
  );
};

export default NfcVisitingCardPage;
