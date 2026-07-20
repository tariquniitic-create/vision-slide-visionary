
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
    { icon: Layout, title: 'Responsive Design', description: 'We build layouts that look and work perfectly on any phone, tablet, or desktop screen.' },
    { icon: ShoppingCart, title: 'E-commerce Solutions', description: 'We build secure, easy-to-use online stores designed strictly to maximize your daily sales.' },
    { icon: Settings, title: 'CMS Integration', description: 'We connect simple backend systems so you can easily update text and images yourself.' },
    { icon: Zap, title: 'Performance Optimization', description: 'We write clean code and compress files so your website loads instantly for every user.' },
    { icon: Shield, title: 'Security Implementation', description: 'We lock down your website with top-tier security to protect your business and customer data.' },
    { icon: Wrench, title: 'Ongoing Maintenance', description: 'We handle all the updates, backups, and bug fixes so your site never crashes.' }
  ];

  const benefits = [
    'Keep your visitors engaged with a clean, modern design that is easy to navigate.',
    'Turn more visitors into paying customers with instant load times and clear layouts.',
    'Build your site on a solid foundation so it easily scales up as your business grows.',
    'Stay ahead of your local competitors using the latest, most reliable coding frameworks.'
  ];

  const subServices = [
    {
      title: 'Static Website Development',
      description: 'We build fast, secure, and affordable websites perfect for simple business profiles and portfolios.',
      icon: FileCode,
      path: '/services/website-development/static-website-development'
    },
    {
      title: 'Dynamic Website Development',
      description: 'We create powerful, data-driven platforms that easily handle complex user logins and databases.',
      icon: Database,
      path: '/services/website-development/dynamic-website-development'
    },
    {
      title: 'Responsive Website Development',
      description: 'We design websites that look and function perfectly on any mobile phone, tablet, or desktop.',
      icon: Smartphone,
      path: '/services/website-development/responsive-website-development'
    },
    {
      title: 'Custom Website Development',
      description: 'We write clean code from scratch to build unique websites that fit your exact needs.',
      icon: Palette,
      path: '/services/website-development/custom-website-development'
    },
    {
      title: 'Ecommerce Website Development',
      description: 'We build digital storefronts designed to sell your products 24/7 with secure, fast checkouts.',
      icon: Store,
      path: '/services/website-development/ecommerce-website-development'
    },
    {
      title: 'WordPress Website Development',
      description: 'We build custom, easy-to-manage websites on the world’s most popular content platform.',
      icon: FileText,
      path: '/services/website-development/wordpress-website-development'
    },
    {
      title: 'Shopify Development',
      description: 'We set up and customize highly profitable online retail stores using Shopify\'s trusted system.',
      icon: ShoppingBag,
      path: '/services/website-development/shopify-development'
    }
  ];

  return (
    <ServicePageTemplate
      title="Website Development"
      metaTitle="Custom & Professional Website Development Services"
      metaDescription="Looking for an affordable web development company? We offer responsive corporate & ecommerce website design & development to scale your business online."
      description="Your website should be your best salesperson. We build fast, secure, and completely custom websites that look great and turn visitors into paying customers."
      heroImage="https://images.unsplash.com/photo-1672309558498-cfcc89afff25"
      features={features}
      benefits={benefits}
      slug="website-development"
      capabilitiesTitle="Complete Development Capabilities"
      capabilitiesDescription="The exact technical standards we follow to build fast, reliable, and high-converting websites."
      whyChooseTitle="Why choose our website development agency?"
      whyChooseDescription="We care about one thing: building a fast, secure website that actually helps you close deals and grow your business."
      ctaTitle="Ready to build your new website?"
      ctaDescription="Tell us about your business, and we will build the exact website you need to hit your growth targets."
    >
      {/* Sub-services Section */}
      <section className="py-24 bg-secondary/20 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Website Development Solutions</h2>
            <p className="text-white/60 max-w-2xl mx-auto">The exact platforms and coding frameworks we use to build sites that load fast, rank on Google, and drive sales.</p>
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
