
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { FileText, Plug, LayoutTemplate, Search, Settings, Lock } from 'lucide-react';

const WordPressWebsiteDevelopmentPage = () => {
  const features = [
    { icon: FileText, title: 'Easy Content Management', description: 'Update your own text, images, and blog posts instantly without needing to know any code.' },
    { icon: LayoutTemplate, title: 'Custom Theme Design', description: 'We design a completely unique website from scratch so you never look like your competitors.' },
    { icon: Plug, title: 'Plugin Integration', description: 'We carefully connect trusted plugins to add powerful features without slowing down your website speed.' },
    { icon: Search, title: 'SEO Optimization', description: 'We structure your code perfectly so your website naturally ranks higher in Google search results.' },
    { icon: Settings, title: 'Custom Page Layouts', description: 'We create custom templates making it incredibly easy for you to manage complex page designs.' },
    { icon: Lock, title: 'Hardened Security', description: 'We lock down your website with advanced firewalls to stop hackers and keep data safe.' }
  ];

  const benefits = [
    'Stop waiting on developers and let your team update text, images, and new pages instantly.',
    'Build your foundation on the most trusted and reliable website platform used by millions of successful brands.',
    'Add powerful new features and tools to your site easily and cheaply whenever your business grows.',
    'Rank higher on Google naturally with clean, fast code that search engines already love.'
  ];

  return (
    <ServicePageTemplate
      title="WordPress Website Development"
      metaTitle="WordPress Website Development Services | Custom Web Design"
      metaDescription="As a professional WordPress website development company, we deliver custom WordPress web design and development. Get responsive, SEO-friendly site solutions."
      description="Get a powerful website you can actually control. We build custom, fast-loading WordPress sites that look incredible and are incredibly easy for your team to update."
      heroImage="https://images.unsplash.com/photo-1499951360447-b19be8fe80f5"
      capabilitiesTitle="Key Capabilities"
      capabilitiesDescription="The exact features we build into your WordPress site so it runs fast, ranks high on Google, and stays completely secure."
      whyChooseTitle="Why choose WordPress?"
      whyChooseDescription="We focus entirely on giving you a fast, beautiful website that your team can actually control and update without ever touching a line of code."
      ctaTitle="Ready to build your website?"
      ctaDescription="Tell us what your business needs, and we will build a custom WordPress site that you can easily manage yourself"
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
