
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { 
  Layout, 
  ShoppingCart, 
  Settings, 
  Zap, 
  Shield, 
  Wrench,
  FileCode,
  Database,
  Smartphone,
  Palette,
  Store,
  FileText,
  ShoppingBag,
  ArrowRight
} from 'lucide-react';

const WebsiteDevelopmentPage = () => {
  const features = [
    { icon: Layout, title: 'Responsive Design', description: 'Flawless experiences across all devices, from mobile phones to ultra-wide desktop monitors.' },
    { icon: ShoppingCart, title: 'E-commerce Solutions', description: 'Robust, secure online stores optimized for high conversion rates and seamless user journeys.' },
    { icon: Settings, title: 'CMS Integration', description: 'Empower your team with intuitive Content Management Systems like WordPress, Webflow, or headless setups.' },
    { icon: Zap, title: 'Performance Optimization', description: 'Lightning-fast load times through advanced caching, image optimization, and clean code architecture.' },
    { icon: Shield, title: 'Security Implementation', description: 'Enterprise-grade security measures to protect your user data and prevent malicious attacks.' },
    { icon: Wrench, title: 'Ongoing Maintenance', description: 'Proactive updates, backups, and technical support to keep your site running smoothly.' }
  ];

  const benefits = [
    'Deliver exceptional user experiences that keep visitors engaged',
    'Improve conversion rates with intuitive navigation and fast load times',
    'Ensure long-term scalability as your business grows',
    'Maintain a competitive edge with modern web technologies'
  ];

  const subServices = [
    {
      title: 'Static Website Development',
      description: 'Fast, secure, and cost-effective sites for corporate brochures and portfolios.',
      icon: FileCode,
      path: '/services/website-development/static-website-development'
    },
    {
      title: 'Dynamic Website Development',
      description: 'Data-driven platforms with complex logic and database integrations.',
      icon: Database,
      path: '/services/website-development/dynamic-website-development'
    },
    {
      title: 'Responsive Website Development',
      description: 'Mobile-first interfaces that adapt perfectly to any screen size.',
      icon: Smartphone,
      path: '/services/website-development/responsive-website-development'
    },
    {
      title: 'Custom Website Development',
      description: 'Bespoke, from-scratch digital solutions built for your unique workflows.',
      icon: Palette,
      path: '/services/website-development/custom-website-development'
    },
    {
      title: 'Ecommerce Website Development',
      description: 'High-converting digital storefronts with robust inventory management.',
      icon: Store,
      path: '/services/website-development/ecommerce-website-development'
    },
    {
      title: 'WordPress Website Development',
      description: 'Custom themes built on the world\'s most popular CMS platform.',
      icon: FileText,
      path: '/services/website-development/wordpress-website-development'
    },
    {
      title: 'Shopify Development',
      description: 'Scalable retail stores powered by Shopify\'s reliable infrastructure.',
      icon: ShoppingBag,
      path: '/services/website-development/shopify-development'
    }
  ];

  return (
    <ServicePageTemplate
      title="Website Development"
      metaTitle="Custom & Professional Website Development Services"
      metaDescription="Looking for an affordable web development company? We offer responsive corporate & ecommerce website design & development to scale your business online."
      description="We craft high-performance, beautifully designed websites that serve as the digital foundation for your brand's success."
      heroImage="https://images.unsplash.com/photo-1672309558498-cfcc89afff25"
      features={features}
      benefits={benefits}
      slug="website-development"
    >
      {/* Sub-services Section */}
      <section className="py-24 bg-secondary/20 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Website Development Solutions</h2>
            <p className="text-white/60 max-w-2xl mx-auto">Explore our specialized development approaches tailored to meet different technical requirements and business objectives.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
                    className="block h-full bg-card border border-white/10 rounded-2xl p-8 hover:bg-card/80 hover:border-accent/50 transition-all duration-300 group"
                  >
                    <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center text-accent mb-6 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-accent transition-colors">{service.title}</h3>
                    <p className="text-white/60 leading-relaxed mb-6">{service.description}</p>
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

export default WebsiteDevelopmentPage;
