
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { Search, FileText, Settings, Link as LinkIcon, Activity, CheckCircle } from 'lucide-react';

const SeoServicePage = () => {
  const features = [
    { icon: Search, title: 'Keyword Research', description: 'In-depth analysis to identify high-value, relevant search terms that your target audience is actively using.' },
    { icon: FileText, title: 'On-Page Optimization', description: 'Strategic placement of keywords, meta tags, and content structuring to improve individual page relevance.' },
    { icon: Settings, title: 'Technical SEO', description: 'Enhancing site architecture, mobile-friendliness, and load speeds to ensure search engines can crawl effectively.' },
    { icon: LinkIcon, title: 'Link Building', description: 'Acquiring high-quality backlinks from authoritative domains to boost your website\'s domain authority.' },
    { icon: Activity, title: 'SEO Audits', description: 'Comprehensive technical and content audits to identify bottlenecks and opportunities for growth.' },
    { icon: CheckCircle, title: 'Performance Tracking', description: 'Continuous monitoring of rankings, traffic, and conversions with detailed monthly reporting.' }
  ];

  const benefits = [
    'Achieve long-term, sustainable organic traffic growth',
    'Build brand credibility and trust by ranking on the first page',
    'Outperform competitors in search engine results pages (SERPs)',
    'Reduce reliance on paid advertising for customer acquisition'
  ];

  return (
    <ServicePageTemplate
      title="SEO Services"
      metaTitle="SEO Services in India | Best SEO Company"
      metaDescription="Looking for a top seo agency in ahmedabad, india? Get affordable small business seo from an expert seo consultant in india to boost your traffic and rankings."
      description="Climb the search engine rankings and drive highly qualified organic traffic to your website with our comprehensive Search Engine Optimization strategies."
      heroImage="https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a"
      features={features}
      benefits={benefits}
      slug="seo-service"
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
