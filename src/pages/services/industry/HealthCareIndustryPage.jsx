
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { HeartPulse, Stethoscope, CalendarCheck, ShieldCheck, BarChart3, Users } from 'lucide-react';

const HealthCareIndustryPage = () => {
  const features = [
    { icon: HeartPulse, title: 'Patient Management', description: 'Manage records, history, and care plans.' },
    { icon: CalendarCheck, title: 'Appointment Systems', description: 'Smart scheduling and reminders.' },
    { icon: Stethoscope, title: 'Clinical Workflows', description: 'Streamline diagnosis and treatment processes.' },
    { icon: ShieldCheck, title: 'Data Security', description: 'Protect sensitive patient information.' },
    { icon: BarChart3, title: 'Health Analytics', description: 'Insights for better care decisions.' },
    { icon: Users, title: 'Staff Coordination', description: 'Coordinate teams and resources efficiently.' }
  ];

  const benefits = [
    'Improve patient experience',
    'Secure and compliant data handling',
    'Streamline clinical operations',
    'Data-driven care decisions'
  ];

  return (
    <ServicePageTemplate
      title="Health Care Industry"
      metaTitle="Healthcare IT Services & Custom Digital Solutions for Care"
      metaDescription="Boost patient care with expert healthcare website development, secure healthcare software development, and modern healthcare app development designed to scale."
      description="Secure, compliant healthcare software solutions for patient management, scheduling, and clinical workflows."
      heroImage="https://images.unsplash.com/photo-1576091160550-2173dba999ef"
      features={features}
      benefits={benefits}
      slug="health-care-industry"
      breadcrumbs={[
        { label: 'Services', path: '/#services' },
        { label: 'Industry Solutions', path: '/services/industry' }
      ]}
      backLink="/services/industry"
      backText="Back to Industry Solutions"
    />
  );
};

export default HealthCareIndustryPage;
