
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import ServicePageTemplate from '@/components/ServicePageTemplate.jsx';
import { Search, Target, Share2, FileText, Mail, BarChart, MapPin, MousePointerClick, Facebook, ArrowRight } from 'lucide-react';

const DigitalMarketingPage = () => {
  const features = [
    { icon: Search, title: 'SEO Optimization', description: 'Get found organically on Google by the exact people searching for what you sell.' },
    { icon: Target, title: 'Search Engine Marketing', description: 'Run highly profitable paid search campaigns that put your offers at the very top.' },
    { icon: Share2, title: 'Social Media Marketing', description: 'Turn casual scrollers into paying customers with active and engaging brand profiles.' },
    { icon: FileText, title: 'Content Marketing', description: 'Publish articles and copy that build instant trust and position you as the expert.' },
    { icon: Mail, title: 'Email Marketing', description: 'Automate your follow-ups to turn warm leads into sales directly through their inbox.' },
    { icon: BarChart, title: 'Analytics & Reporting', description: 'Know exactly where your money is going with clear and simple performance tracking' }
  ];

  const benefits = [
    'Run highly targeted campaigns that bring a massive return on your investment.',
    'Get your brand seen across the platforms where your buyers actually hang out.',
    'Build a loyal audience that keeps coming back to buy from you again.',
    'Drive a steady flow of high-quality leads directly to your sales team.'
  ];

  const subServices = [
    {
      title: 'SEO Services',
      description: 'Rank higher on Google and multiply your organic website traffic.',
      icon: Search,
      path: '/services/digital-marketing/seo-service'
    },
    {
      title: 'Local SEO',
      description: 'Capture nearby customers by dominating Google Maps and local search',
      icon: MapPin,
      path: '/services/digital-marketing/local-seo-service'
    },
    {
      title: 'Google Ads',
      description: 'Put your business directly in front of high-intent buyers.',
      icon: MousePointerClick,
      path: '/services/digital-marketing/google-ads'
    },
    {
      title: 'Social Media Management',
      description: 'Grow a loyal audience and build a brand people trust.',
      icon: Share2,
      path: '/services/digital-marketing/social-media-management'
    },
    {
      title: 'Meta Ads',
      description: 'Run profitable Facebook and Instagram campaigns that convert fast.',
      icon: Target,
      path: '/services/digital-marketing/meta-ads'
    }
  ];

  return (
    <ServicePageTemplate
      title="Digital Marketing"
      metaTitle="Best Digital Marketing Company | Top Services"
      metaDescription="Grow with a top digital marketing agency. We offer 360 digital marketing services in Gujarat & India to boost your creative digital strategy."
      description="Get your brand seen by the exact right people. We run data-backed marketing campaigns that drive actual revenue."
      heroImage="https://images.unsplash.com/photo-1625296276703-3fbc924f07b5"
      features={features}
      benefits={benefits}
      slug="digital-marketing"
    >
      {/* Sub-services Section */}
      <section className="py-24 bg-secondary/20 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Specialized Digital Marketing Services</h2>
            <p className="text-white/60 max-w-2xl mx-auto">We focus strictly on the channels that bring in ready-to-buy customers and scale your business.</p>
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

export default DigitalMarketingPage;
