
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { FileText, Plug, LayoutTemplate, Search, Settings, Lock } from 'lucide-react';

const WordPressWebsiteDevelopmentPage = () => {
  const features = [
    { icon: FileText, title: 'Easy Content Management', description: 'Intuitive dashboard allowing your team to publish posts and update pages without coding knowledge.' },
    { icon: LayoutTemplate, title: 'Custom Theme Design', description: 'Unique, lightweight WordPress themes built from scratch to match your exact brand specifications.' },
    { icon: Plug, title: 'Plugin Ecosystem Integration', description: 'Careful selection and configuration of reliable plugins to extend site functionality safely.' },
    { icon: Search, title: 'Built-in SEO Optimization', description: 'Semantic markup and proper integration with leading SEO tools like Yoast or RankMath.' },
    { icon: Settings, title: 'Advanced Custom Fields', description: 'Tailored content structures making complex page layouts easy to manage for administrators.' },
    { icon: Lock, title: 'Hardened Security', description: 'Implementation of strict security protocols, firewalls, and login protections specific to WordPress.' }
  ];

  const benefits = [
    'Empower your marketing team to update content independently',
    'Leverage the world\'s most popular CMS for long-term stability',
    'Scale functionality cost-effectively using proven plugins',
    'Maintain strong search visibility with structured, SEO-ready architecture'
  ];

  return (
    <ServicePageTemplate
      title="WordPress Website Development"
      metaTitle="WordPress Website Development Services | Custom Web Design"
      metaDescription="As a professional WordPress website development company, we deliver custom WordPress web design and development. Get responsive, SEO-friendly site solutions."
      description="Harness the power and flexibility of WordPress with custom-built themes that combine stunning design with an easy-to-use administrative experience."
      heroImage="https://images.unsplash.com/photo-1499951360447-b19be8fe80f5"
      features={features}
      benefits={benefits}
      slug="wordpress-website-development"
      breadcrumbs={[
        { label: 'Services', path: '/#services' },
        { label: 'Website Development', path: '/services/website-development' }
      ]}
      backLink="/services/website-development"
      backText="Back to Website Development"
    />
  );
};

export default WordPressWebsiteDevelopmentPage;
