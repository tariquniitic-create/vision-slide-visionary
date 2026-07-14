
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { Database, BarChart, Layers, Settings, Users, ShieldCheck } from 'lucide-react';

const ErpSoftwareDevelopmentPage = () => {
  const features = [
    { icon: Layers, title: 'Integrated Business Processes', description: 'Unify your finance, HR, supply chain, and manufacturing operations into a single cohesive system.' },
    { icon: BarChart, title: 'Real-Time Data Analytics', description: 'Gain actionable insights with live dashboards and comprehensive reporting tools.' },
    { icon: Database, title: 'Scalable Architecture', description: 'Built to grow with your enterprise, handling increasing data volumes and user loads effortlessly.' },
    { icon: Settings, title: 'Customizable Workflows', description: 'Tailor the system to match your exact operational procedures and approval hierarchies.' },
    { icon: Users, title: 'Multi-Module Support', description: 'Deploy specific modules as needed, from CRM and inventory to accounting and project management.' },
    { icon: ShieldCheck, title: 'Enterprise Security', description: 'Role-based access control and advanced encryption to protect sensitive corporate data.' }
  ];

  const benefits = [
    'Improve operational efficiency by eliminating redundant data entry',
    'Reduce costs through optimized resource allocation and inventory management',
    'Make better, faster decisions backed by real-time organizational data',
    'Enhance collaboration across departments with a single source of truth'
  ];

  return (
    <ServicePageTemplate
      title="ERP Software Development"
      metaTitle="ERP Software Development Company | Custom ERP Solutions"
      metaDescription="Get scalable enterprise ERP software development. Our expert ERP application development services deliver custom, cloud-based solutions built to optimize growth."
      description="Streamline your enterprise operations with custom Enterprise Resource Planning solutions designed to integrate and optimize every facet of your business."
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
    />
  );
};

export default ErpSoftwareDevelopmentPage;
