
import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, CheckCircle, ArrowRight } from 'lucide-react';
import { optimizeImage } from '@/lib/utils.js';
import { openQuoteForm } from '@/components/QuoteFormModal.jsx';

const ServicePageTemplate = ({ 
  title, 
  description, 
  heroImage, 
  features, 
  benefits, 
  slug,
  metaTitle,
  metaDescription,
  breadcrumbs = [],
  backLink = "/#services",
  backText = "Back to all services",
  capabilitiesTitle = "Complete Marketing Capabilities",
  capabilitiesDescription = "The exact tools and strategies we use to drive traffic, capture leads, and grow your revenue.",
  whyChooseTitle = "Why choose our digital marketing agency?",
  whyChooseDescription = "We care about one thing: making sure your marketing budget brings back more money than you spend.",
  ctaTitle = "Ready to scale your brand?",
  ctaDescription = "Tell us what you want to achieve, and we will build the exact marketing plan to get you there.",
  children
}) => {
  return (
    <>
      <Helmet>
        <title>{metaTitle || `${title} | Uniitic Technolabs`}</title>
        <meta name="description" content={metaDescription || description} />
      </Helmet>

      <main className="bg-background min-h-screen pt-[88px]">
        {/* Hero Section */}
        <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src={optimizeImage(heroImage, { w: 1920, q: 65 })}
              alt={title}
              width="1920"
              height="1080"
              fetchpriority="high"
              decoding="async"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 hero-overlay" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full mt-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center justify-center space-x-2 text-sm md:text-base text-white/60 mb-6 flex-wrap"
            >
              <Link to="/" className="hover:text-accent transition-colors">Home</Link>
              <ChevronRight className="w-4 h-4" />
              {breadcrumbs.length > 0 ? (
                breadcrumbs.map((crumb, index) => (
                  <React.Fragment key={index}>
                    <Link to={crumb.path} className="hover:text-accent transition-colors">
                      {crumb.label}
                    </Link>
                    <ChevronRight className="w-4 h-4" />
                  </React.Fragment>
                ))
              ) : (
                <>
                  <span>Services</span>
                  <ChevronRight className="w-4 h-4" />
                </>
              )}
              <span className="text-white font-medium">{title}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6"
              style={{ letterSpacing: '-0.02em' }}
            >
              {title}
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto leading-relaxed"
            >
              {description}
            </motion.p>
          </div>
        </section>

        {/* Optional Custom Content (like sub-services grid) */}
        {children}

        {/* Features Section */}
        <section className="py-24 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{capabilitiesTitle}</h2>
              <p className="text-white/60 max-w-2xl mx-auto">{capabilitiesDescription}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="bg-card/50 border border-white/5 rounded-2xl p-8 hover:bg-card transition-colors duration-300 group"
                  >
                    <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center text-accent mb-6 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                    <p className="text-white/60 leading-relaxed">{feature.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-24 bg-secondary/30 relative border-y border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                  {whyChooseTitle}
                </h2>
                <p className="text-lg text-white/70 mb-8 leading-relaxed">
                  {whyChooseDescription}
                </p>
                
                <div className="space-y-4">
                  {benefits.map((benefit, index) => (
                    <motion.div 
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="flex items-start space-x-4"
                    >
                      <div className="mt-1 bg-accent/20 rounded-full p-1">
                        <CheckCircle className="w-5 h-5 text-accent" />
                      </div>
                      <span className="text-white/80 text-lg">{benefit}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative rounded-2xl overflow-hidden aspect-square lg:aspect-auto lg:h-[500px]"
              >
                <img 
                  src={optimizeImage(heroImage, { w: 800, q: 65 })} 
                  alt={`${title} benefits`} 
                  width="800"
                  height="800"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-background/80 to-transparent" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-32 relative text-center px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">{ctaTitle}</h2>
            <p className="text-xl text-white/60 mb-10">{ctaDescription}</p>
            <button
              type="button"
              onClick={() => openQuoteForm()}
              className="inline-flex items-center space-x-2 px-8 py-4 bg-accent text-accent-foreground rounded-xl font-bold text-lg hover:bg-accent/90 hover:-translate-y-1 hover:shadow-[0_8px_25px_rgba(255,255,255,0.3)] transition-all duration-300 active:scale-[0.98]"
            >
              <span>Get a Free Quotation</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            
            <div className="mt-12 pt-8 border-t border-white/10">
              <Link to={backLink} className="text-white/50 hover:text-white transition-colors inline-flex items-center space-x-2">
                <ChevronRight className="w-4 h-4 rotate-180" />
                <span>{backText}</span>
              </Link>
            </div>
          </motion.div>
        </section>
      </main>
    </>
  );
};

export default ServicePageTemplate;
