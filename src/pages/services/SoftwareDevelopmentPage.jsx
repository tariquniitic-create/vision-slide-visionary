
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { 
  Code, 
  Cloud, 
  Webhook, 
  Database, 
  TestTubes, 
  LifeBuoy,
  Layers,
  Rocket,
  Settings,
  ArrowRight
} from 'lucide-react';

const SoftwareDevelopmentPage = () => {
  const features = [
    { icon: Code, title: 'Custom Solutions', description: 'Bespoke software applications engineered specifically to solve your unique business challenges.' },
    { icon: Cloud, title: 'Cloud Integration', description: 'Scalable cloud architectures utilizing AWS, Google Cloud, or Azure for maximum reliability.' },
    { icon: Webhook, title: 'API Development', description: 'Secure, high-performance REST and GraphQL APIs to connect your digital ecosystem.' },
    { icon: Database, title: 'Database Design', description: 'Optimized database structures ensuring fast data retrieval and secure storage.' },
    { icon: TestTubes, title: 'Testing & QA', description: 'Rigorous automated and manual testing protocols to guarantee bug-free deployments.' },
    { icon: LifeBuoy, title: 'Dedicated Support', description: 'Continuous monitoring, updates, and dedicated technical support post-launch.' }
  ];

  const benefits = [
    'Dramatically improve operational efficiency with automated workflows',
    'Ensure system reliability with enterprise-grade architecture',
    'Reduce long-term software costs through scalable design',
    'Gain a competitive advantage with proprietary technological tools'
  ];

  const subServices = [
    {
      title: 'ERP Software Development',
      description: 'Integrated enterprise resource planning solutions to streamline your business operations.',
      icon: Layers,
      path: '/services/software-development/erp-software-development'
    },
    {
      title: 'Software Product Development',
      description: 'End-to-end development of market-ready software products and MVPs.',
      icon: Rocket,
      path: '/services/software-development/software-product-development'
    },
    {
      title: 'Custom Software Development',
      description: 'Tailored software solutions built specifically for your unique workflows.',
      icon: Settings,
      path: '/services/software-development/custom-software-development'
    },
    {
      title: 'SaaS Development',
      description: 'Scalable, cloud-based software platforms designed for recurring revenue.',
      icon: Cloud,
      path: '/services/software-development/saas-development'
    }
  ];

  return (
    <ServicePageTemplate
      title="Software Development"
      metaTitle="Custom Software Development Company | Scalable Tech Solutions"
      metaDescription="Get robust software development solutions with our end-to-end software development services. We build scalable, enterprise-grade products tailored to you."
      description="Transform your operational efficiency with robust, custom software solutions built on cutting-edge technological stacks."
      heroImage="https://images.unsplash.com/photo-1519241047957-be31d7379a5d"
      features={features}
      benefits={benefits}
      slug="software-development"
    >
      {/* Sub-services Section */}
      <section className="py-24 bg-secondary/20 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Software Development Solutions</h2>
            <p className="text-white/60 max-w-2xl mx-auto">Explore our specialized engineering approaches tailored to meet complex technical requirements and enterprise objectives.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {subServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Link 
                    to={service.path}
                    className="block h-full bg-card border border-white/10 rounded-2xl p-8 hover:bg-card/80 hover:border-accent/50 transition-all duration-300 group flex flex-col"
                  >
                    <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center text-accent mb-6 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-accent transition-colors">{service.title}</h3>
                    <p className="text-white/60 leading-relaxed mb-6 flex-grow">{service.description}</p>
                    <div className="flex items-center text-accent font-medium text-sm mt-auto">
                      <span>Learn more</span>
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </ServicePageTemplate>
  );
};

export default SoftwareDevelopmentPage;
