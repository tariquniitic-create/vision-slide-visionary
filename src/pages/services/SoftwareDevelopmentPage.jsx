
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
    { icon: Code, title: 'Custom Solutions', description: 'We code completely custom software to solve the exact problems slowing down your daily operations.' },
    { icon: Cloud, title: 'Cloud Integration', description: 'We securely host your software on the cloud so it runs incredibly fast and never crashes.' },
    { icon: Webhook, title: 'API Development', description: 'We connect your new software directly to the other apps and tools your team already uses.' },
    { icon: Database, title: 'Database Design', description: 'We build secure databases to safely store and instantly retrieve your most important company information.' },
    { icon: TestTubes, title: 'Rigorous Testing', description: 'We thoroughly test every single feature before launch to guarantee your software runs completely bug-free.' },
    { icon: LifeBuoy, title: 'Dedicated Support', description: 'We handle all the technical maintenance, updates, and bug fixes long after your software launches.' }
  ];

  const benefits = [
    'Save hundreds of hours every month by completely automating your slowest daily tasks.',
    'Run your business on a rock-solid platform that never crashes or loses your data.',
    'Save money long-term by building exactly what you need instead of paying for expensive monthly subscriptions.',
    'Dominate your local competitors by owning a custom system they simply do not have access to.'
  ];

  const subServices = [
    {
      title: 'ERP Software Development',
      description: 'We build powerful central systems to manage your entire business, inventory, and staff perfectly.',
      icon: Layers,
      path: '/services/software-development/erp-software-development'
    },
    {
      title: 'Software Product Development',
      description: 'We turn your big ideas into fully functioning, market-ready software products and MVPs quickly.',
      icon: Rocket,
      path: '/services/software-development/software-product-development'
    },
    {
      title: 'Custom Software Development',
      description: 'We write clean code from scratch to completely automate your exact daily business workflows.',
      icon: Settings,
      path: '/services/software-development/custom-software-development'
    },
    {
      title: 'SaaS Development',
      description: 'We build fast, secure cloud-based platforms designed strictly to generate monthly recurring revenue.',
      icon: Cloud,
      path: '/services/software-development/saas-development'
    }
  ];

  return (
    <ServicePageTemplate
      title="Software Development"
      metaTitle="Custom Software Development Company | Scalable Tech Solutions"
      metaDescription="Get robust software development solutions with our end-to-end software development services. We build scalable, enterprise-grade products tailored to you."
      description="Stop wasting hours on manual tasks. We build powerful, custom software that automates your daily operations, cuts your costs, and runs your business flawlessly."
      heroImage="https://images.unsplash.com/photo-1519241047957-be31d7379a5d"
      features={features}
      benefits={benefits}
      capabilitiesTitle="Complete Software Capabilities"
      capabilitiesDescription="The exact technical standards we follow to build reliable, fast, and highly secure software for your business."
      whyChooseTitle="Why build custom software?"
      whyChooseDescription="We care about one thing: building a powerful system that cuts out your manual daily work and saves your business serious money."
      ctaTitle="Ready to build your software?"
      ctaDescription="Tell us exactly what your business needs to automate, and we will code the exact platform to make it happen."
      slug="software-development"
    >
      {/* Sub-services Section */}
      <section className="py-24 bg-secondary/20 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 uppercase">Software Development Solutions</h2>
            <p className="text-white/60 max-w-2xl mx-auto">The exact custom platforms and tools we build to solve your most complex business bottlenecks and scale your operations.</p>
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
