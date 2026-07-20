
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { Smartphone, Monitor, Maximize, Chrome as Browser, Touchpad, LayoutGrid } from 'lucide-react';

const ResponsiveWebsiteDevelopmentPage = () => {
  const features = [
    { icon: Smartphone, title: 'Mobile-First Design', description: 'We design for mobile phones first to guarantee a flawless experience for your biggest audience.' },
    { icon: Browser, title: 'Cross-Browser Compatibility', description: 'We test your site rigorously so it works perfectly across Chrome, Safari, and Firefox.' },
    { icon: LayoutGrid, title: 'Flexible Grid Layouts', description: 'We build fluid page layouts that instantly stretch or shrink to fit any screen perfectly.' },
    { icon: Touchpad, title: 'Touch-Friendly Interfaces', description: 'We create easy-to-tap buttons and simple menus designed specifically for fingers, not just mice.' },
    { icon: Maximize, title: 'Adaptive Media', description: 'Your images and videos will automatically resize themselves so they always load fast and look sharp.' },
    { icon: Monitor, title: 'Resolution Independence', description: 'We use high-quality graphics and text that never look blurry, even on the newest HD screens.' }
  ];

  const benefits = [
    'Stop losing sales from mobile users who bounce off slow, poorly formatted pages.',
    'Rank significantly higher on Google because their algorithm strongly rewards mobile-friendly websites.',
    'Give your customers a perfectly smooth, trustworthy experience whether they use a phone or a laptop.',
    'Save money by building and paying for just one single website that works flawlessly across every device.'
  ];

  return (
    <ServicePageTemplate
      title="Responsive Website Development"
      metaTitle="Responsive Web Development Services | Mobile-Friendly Design"
      metaDescription="Partner with a top responsive website design company for custom, SEO-friendly responsive website development. Get mobile-friendly solutions that drive growth."
      description="Your customers are searching on their phones. We build websites that look perfect and function smoothly whether they are viewed on a mobile phone, a tablet, or a desktop computer."
      capabilitiesTitle="Key Capabilities"
      capabilitiesDescription="The exact design standards we use to ensure your website adapts instantly to any screen size and keeps visitors engaged."
      whyChooseTitle="Why build a responsive website?"
      whyChooseDescription="We focus completely on building websites that look perfect on any screen, ensuring your customers stay engaged and ready to buy no matter what device they use."
      ctaTitle="Ready to upgrade your website?"
      ctaDescription="Tell us about your business, and we will build a modern, mobile-friendly website that turns your phone traffic into actual sales."
      heroImage="https://images.unsplash.com/photo-1522542550221-31fd19575a2d"
      features={features}
      benefits={benefits}
      slug="responsive-website-development"
      breadcrumbs={[
        { label: 'Services', path: '/#services' },
        { label: 'Website Development', path: '/services/website-development' }
      ]}
      backLink="/services/website-development"
      backText="Back to Website Development"
    />
  );
};

export default ResponsiveWebsiteDevelopmentPage;
