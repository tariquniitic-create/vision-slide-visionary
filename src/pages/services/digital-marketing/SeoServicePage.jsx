
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { Search, FileText, Settings, Link as LinkIcon, Activity, CheckCircle } from 'lucide-react';

const SeoServicePage = () => {
  const features = [
    { icon: Search, title: 'Keyword Research', description: 'We find the exact terms and high-value phrases your perfect customers are typing into Google every day.' },
    { icon: FileText, title: 'On-Page Optimization', description: 'We structure your website content and tags so Google understands exactly what you do and who you serve.' },
    { icon: Settings, title: 'Technical SEO', description: 'We fix site speed, mobile formatting, and backend code so search engines can crawl and rank you easily.' },
    { icon: LinkIcon, title: 'Link Building', description: 'We earn high-quality backlinks from trusted websites to build your domain authority and push your rankings higher.' },
    { icon: Activity, title: 'SEO Audits', description: 'We run a deep dive into your current website to find exactly what is holding your search traffic back.' },
    { icon: CheckCircle, title: 'Performance Tracking', description: 'We monitor your keyword rankings and organic traffic growth with clear and simple monthly reports.' }
  ];

  const benefits = [
    'Get consistent, free organic traffic that grows month over month.',
    'Build instant trust with buyers by ranking on the first page of Google.',
    'Outrank your local competitors and steal their market share.',
    'Stop relying entirely on expensive paid ads to find new customers.'
  ];

  return (
    <ServicePageTemplate
      title="SEO Services"
      metaTitle="SEO Services in India | Best SEO Company"
      metaDescription="Looking for a top seo agency in ahmedabad, india? Get affordable small business seo from an expert seo consultant in india to boost your traffic and rankings."
      description="Rank higher on Google and multiply your organic website traffic. We use data-backed SEO strategies to put your website directly in front of customers actively searching for what you sell."
      heroImage="https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a"
      features={features}
      benefits={benefits}
      slug="seo-service"
      capabilitiesTitle="Key Capabilities"
      capabilitiesDescription="The exact search engine strategies we use to boost your rankings, capture free organic traffic, and grow your revenue."
      whyChooseTitle="Why choose our SEO services?"
      whyChooseDescription="We care about one thing: getting your website to the top of Google so you can generate consistent leads without paying for ads."
      ctaTitle="Ready to climb the rankings?"
      ctaDescription="Tell us about your website and we will show you exactly how to capture more organic traffic."
      breadcrumbs={[
        { label: 'Services', path: '/#services' },
        { label: 'Digital Marketing', path: '/services/digital-marketing' }
      ]}
      backLink="/services/digital-marketing"
      backText="Back to Digital Marketing"
    />
  );
};

export default SeoServicePage;
