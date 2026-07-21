
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { Database, BarChart, Layers, Settings, Users, ShieldCheck } from 'lucide-react';

const ErpSoftwareDevelopmentPage = () => {
  const features = [
    { icon: Layers, title: 'All-in-One System', description: 'We combine your finance, HR, and daily operations into one incredibly simple central platform.' },
    { icon: BarChart, title: 'Live Dashboards', description: 'See exactly how much money your business is making right now with live tracking.' },
    { icon: Database, title: 'Built to Scale', description: 'We build a rock-solid foundation that easily handles massive amounts of data and users.' },
    { icon: Settings, title: 'Custom Workflows', description: 'We code the entire system to perfectly match how your staff already works daily.' },
    { icon: Users, title: 'Add-on Modules', description: 'Easily add new tools for accounting, inventory, or project management exactly when you need them.' },
    { icon: ShieldCheck, title: 'Maximum Security', description: 'We lock down your platform so your employees only see exactly what they need to.' }
  ];

  const benefits = [
    'Stop wasting hours every single day typing the exact same information into three different spreadsheets.',
    'Never lose track of your inventory again and stop overspending on wasted materials or lost products.',
    'Make incredibly smart business decisions instantly based on completely accurate, live daily numbers.',
    'Get your entire staff from sales to HR to accounting, working perfectly together on one simple platform.'
  ];

  return (
    <ServicePageTemplate
      title="ERP Software Development"
      metaTitle="ERP Software Development Company | Custom ERP Solutions"
      metaDescription="Get scalable enterprise ERP software development. Our expert ERP application development services deliver custom, cloud-based solutions built to optimize growth."
      description="Stop using ten different messy apps to run your company. We build one single, custom platform to easily manage your staff, inventory, and finances completely in one place."
      heroImage="https://images.unsplash.com/photo-1460925895917-afdab827c52f"
      features={features}
      benefits={benefits}
      slug="erp-software-development"
      breadcrumbs={[
        { label: 'Services', path: '/#services' },
        { label: 'Software Development', path: '/services/software-development' }
      ]}
      backLink="/services/software-development"
      backText="Back to Software Development"
      capabilitiesTitle="Key Capabilities"
      capabilitiesDescription="The exact tools we build into your custom ERP so you can manage every single part of your business from one simple dashboard."
      whyChooseTitle="Why build custom ERP software?"
      whyChooseDescription="We focus completely on building one powerful system that kills your daily confusion, organizes your entire team, and saves your business serious time and money."
      ctaTitle="Ready to organize your business?"
      ctaDescription="Tell us exactly what daily tasks are slowing your team down, and we will build a custom system to fix them permanently."
    />
  );
};

export default ErpSoftwareDevelopmentPage;
