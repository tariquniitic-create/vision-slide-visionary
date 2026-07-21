
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, ChevronRight, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import uniiticLogo from '@/assets/uniitic-logo.svg';
import { openQuoteForm } from '@/components/QuoteFormModal.jsx';
import { useTheme } from '@/hooks/useTheme';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState(null);
  const [isIndustryOpen, setIsIndustryOpen] = useState(false);
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsServicesOpen(false);
    setActiveSubmenu(null);
  }, [location]);

  const serviceLinks = [
    { 
      name: 'Digital Marketing', 
      path: '/services/digital-marketing',
      subServices: [
        { name: 'SEO Services', path: '/services/digital-marketing/seo-service' },
        { name: 'Local SEO', path: '/services/digital-marketing/local-seo-service' },
        { name: 'Google Ads', path: '/services/digital-marketing/google-ads' },
        { name: 'Social Media Management', path: '/services/digital-marketing/social-media-management' },
        { name: 'Meta Ads', path: '/services/digital-marketing/meta-ads' }
      ]
    },
    { 
      name: 'Website Development', 
      path: '/services/website-development',
      subServices: [
        { name: 'Static Website Development', path: '/services/website-development/static-website-development' },
        { name: 'Dynamic Website Development', path: '/services/website-development/dynamic-website-development' },
        { name: 'Responsive Website Development', path: '/services/website-development/responsive-website-development' },
        { name: 'Custom Website Development', path: '/services/website-development/custom-website-development' },
        { name: 'Ecommerce Website Development', path: '/services/website-development/ecommerce-website-development' },
        { name: 'WordPress Website Development', path: '/services/website-development/wordpress-website-development' },
        { name: 'Shopify Development', path: '/services/website-development/shopify-development' }
      ]
    },
    { 
      name: 'Software Development', 
      path: '/services/software-development',
      subServices: [
        { name: 'ERP Software Development', path: '/services/software-development/erp-software-development' },
        { name: 'Software Product Development', path: '/services/software-development/software-product-development' },
        { name: 'Custom Software Development', path: '/services/software-development/custom-software-development' },
        { name: 'SaaS Development', path: '/services/software-development/saas-development' }
      ]
    },
    { 
      name: 'App Development', 
      path: '/services/app-development',
      subServices: [
        { name: 'Android App Development', path: '/services/app-development/android-app-development' },
        { name: 'iPhone Application Development', path: '/services/app-development/iphone-application-development' },
        { name: 'React Native App Development', path: '/services/app-development/react-native-app-development' },
        { name: 'Flutter App Development', path: '/services/app-development/flutter-app-development' },
        { name: 'Cross Platform App', path: '/services/app-development/cross-platform-app' }
      ]
    },
    { 
      name: 'Branding', 
      path: '/services/branding',
      subServices: [
        { name: 'Logo Design', path: '/services/branding/logo-design' },
        { name: 'Branding Kit', path: '/services/branding/branding-kit' },
        { name: 'Brochure Design', path: '/services/branding/brochure-design' },
        { name: 'Corporate Office Designing', path: '/services/branding/corporate-office-designing' },
        { name: 'Packaging Designing', path: '/services/branding/packaging-designing' }
      ]
    },
    { 
      name: 'Printing', 
      path: '/services/printing',
      subServices: [
        { name: 'Visiting Card', path: '/services/printing/visiting-card' },
        { name: 'NFC Visiting Card', path: '/services/printing/nfc-visiting-card' },
        { name: 'Brochure', path: '/services/printing/brochure' },
        { name: 'Corporate Office Brand Printing', path: '/services/printing/corporate-office-brand-printing' },
        { name: 'Standy', path: '/services/printing/standy' },
        { name: 'Banner', path: '/services/printing/banner' }
      ]
    },
    { 
      name: 'Exhibition Stall', 
      path: '/services/exhibition-stall',
      subServices: [
        { name: '3D Exhibition Stall Designing', path: '/services/exhibition-stall/3d-exhibition-stall-designing' },
        { name: '3D Exhibition Stall Fabrication', path: '/services/exhibition-stall/3d-exhibition-stall-fabrication' },
        { name: 'Exhibition Panel Designing', path: '/services/exhibition-stall/exhibition-panel-designing' },
        { name: 'Exhibition Panel Printing', path: '/services/exhibition-stall/exhibition-panel-printing' }
      ]
    }
  ];

  const industryLinks = [
    { name: 'Plastic Industry', path: '/services/industry/plastic-industry' },
    { name: 'Rotomoulding Industry', path: '/services/industry/rotomoulding-industry' },
    { name: 'Chemical Industry', path: '/services/industry/chemical-industry' },
    { name: 'Health Care Industry', path: '/services/industry/health-care-industry' },
    { name: 'Real Estate Industry', path: '/services/industry/real-estate-industry' }
  ];

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Portfolio', path: '/#work' },
    { name: 'About', path: '/about' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' }
  ];

  const handleNavClick = (e, path) => {
    if (path.startsWith('/#')) {
      if (location.pathname !== '/') {
        return;
      }
      e.preventDefault();
      const element = document.querySelector(path.replace('/', ''));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass border-b border-white/10' : 'bg-transparent'}`}>
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[88px]">
          <Link to="/" className="flex items-center group focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent rounded-lg">
            <img
              src={uniiticLogo}
              alt="Uniitic Technolabs"
              className="h-11 w-auto transition-transform duration-300 group-hover:scale-105"
            />
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-[16px] font-medium text-white/70 hover:text-accent transition-colors">Home</Link>
            
            {/* Services Dropdown - Desktop */}
            <div 
              className="relative group"
              onMouseEnter={() => setIsServicesOpen(true)}
              onMouseLeave={() => {
                setIsServicesOpen(false);
                setActiveSubmenu(null);
              }}
            >
              <button className="flex items-center space-x-1 text-[16px] font-medium text-white/70 hover:text-accent transition-colors py-2">
                <span>Services</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isServicesOpen ? 'rotate-180 text-accent' : ''}`} />
              </button>
              
              <AnimatePresence>
                {isServicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 w-64 pt-2"
                  >
                    <div className="glass-modal rounded-xl border border-white/10 shadow-xl overflow-visible py-2 relative">
                      {serviceLinks.map((service, idx) => (
                        <div 
                          key={service.path}
                          className="relative"
                          onMouseEnter={() => setActiveSubmenu(idx)}
                        >
                          <Link
                            to={service.path}
                            className="flex items-center justify-between px-4 py-2.5 text-sm text-white/70 hover:text-accent hover:bg-white/5 transition-colors"
                          >
                            <span>{service.name}</span>
                            {service.subServices && <ChevronRight className="w-4 h-4" />}
                          </Link>
                          
                          {/* Nested Submenu */}
                          {service.subServices && activeSubmenu === idx && (
                            <div className="absolute top-0 left-full w-64 pl-1">
                              <div className="glass-modal rounded-xl border border-white/10 shadow-xl overflow-hidden py-2">
                                {service.subServices.map((sub) => (
                                  <Link
                                    key={sub.path}
                                    to={sub.path}
                                    className="block px-4 py-2.5 text-sm text-white/70 hover:text-accent hover:bg-white/5 transition-colors"
                                  >
                                    {sub.name}
                                  </Link>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Industry Dropdown - Desktop */}
            <div 
              className="relative group"
              onMouseEnter={() => setIsIndustryOpen(true)}
              onMouseLeave={() => setIsIndustryOpen(false)}
            >
              <button className="flex items-center space-x-1 text-[16px] font-medium text-white/70 hover:text-accent transition-colors py-2">
                <span>Industry</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isIndustryOpen ? 'rotate-180 text-accent' : ''}`} />
              </button>
              <AnimatePresence>
                {isIndustryOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 w-64 pt-2"
                  >
                    <div className="glass-modal rounded-xl border border-white/10 shadow-xl overflow-hidden py-2">
                      {industryLinks.map((item) => (
                        <Link
                          key={item.path}
                          to={item.path}
                          className="block px-4 py-2.5 text-sm text-white/70 hover:text-accent hover:bg-white/5 transition-colors"
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>


            {navLinks.filter(l => l.name !== 'Home').map(link => (
              <Link 
                key={link.name} 
                to={link.path} 
                onClick={e => handleNavClick(e, link.path)} 
                className="text-[16px] font-medium text-white/70 hover:text-accent transition-colors relative group"
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to day mode' : 'Switch to night mode'}
              title={theme === 'dark' ? 'Day mode' : 'Night mode'}
              className="p-2.5 rounded-lg border border-white/10 text-white/80 hover:text-accent hover:border-accent/40 transition-colors"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button type="button" onClick={() => openQuoteForm()} className="px-6 py-2.5 bg-accent text-accent-foreground rounded-lg font-semibold text-sm hover:bg-accent/90 hover:-translate-y-0.5 hover:shadow-[0_4px_14px_rgba(255,255,255,0.3)] transition-all duration-200 active:scale-[0.98]">
              Get Quotation
            </button>
          </div>

          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to day mode' : 'Switch to night mode'}
              className="p-2 rounded-lg text-white hover:text-accent transition-colors"
            >
              {theme === 'dark' ? <Sun size={22} /> : <Moon size={22} />}
            </button>
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-white hover:text-accent transition-colors rounded-lg">
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.3 }} className="md:hidden glass border-t border-white/10 overflow-hidden">
            <div className="px-4 py-6 space-y-4">
              <Link to="/" className="block text-base font-medium text-white/70 hover:text-accent transition-colors">Home</Link>
              
              <div className="space-y-2">
                <button 
                  onClick={() => setIsServicesOpen(!isServicesOpen)}
                  className="flex items-center justify-between w-full text-base font-medium text-white/70 hover:text-accent transition-colors"
                >
                  <span>Services</span>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isServicesOpen ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {isServicesOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden pl-4 space-y-2 pt-2 border-l border-white/10 ml-2"
                    >
                      {serviceLinks.map((service, idx) => (
                        <div key={service.path} className="space-y-1">
                          <div className="flex items-center justify-between">
                            <Link
                              to={service.path}
                              className="block text-sm text-white/80 hover:text-accent py-2 flex-1"
                            >
                              {service.name}
                            </Link>
                            {service.subServices && (
                              <button 
                                onClick={() => setActiveSubmenu(activeSubmenu === idx ? null : idx)}
                                className="p-2 text-white/60 hover:text-accent"
                              >
                                <ChevronDown className={`w-4 h-4 transition-transform ${activeSubmenu === idx ? 'rotate-180' : ''}`} />
                              </button>
                            )}
                          </div>
                          
                          {/* Mobile Nested Submenu */}
                          {service.subServices && activeSubmenu === idx && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="pl-4 border-l border-white/10 ml-2 space-y-1"
                            >
                              {service.subServices.map(sub => (
                                <Link
                                  key={sub.path}
                                  to={sub.path}
                                  className="block text-sm text-white/60 hover:text-accent py-1.5"
                                >
                                  {sub.name}
                                </Link>
                              ))}
                            </motion.div>
                          )}
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Mobile Industry */}
              <div className="space-y-2">
                <button 
                  onClick={() => setIsIndustryOpen(!isIndustryOpen)}
                  className="flex items-center justify-between w-full text-base font-medium text-white/70 hover:text-accent transition-colors"
                >
                  <span>Industry</span>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isIndustryOpen ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {isIndustryOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden pl-4 space-y-1 pt-2 border-l border-white/10 ml-2"
                    >
                      {industryLinks.map(item => (
                        <Link
                          key={item.path}
                          to={item.path}
                          className="block text-sm text-white/70 hover:text-accent py-2"
                        >
                          {item.name}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>



              {navLinks.filter(l => l.name !== 'Home').map(link => (
                <Link key={link.name} to={link.path} onClick={e => handleNavClick(e, link.path)} className="block text-base font-medium text-white/70 hover:text-accent transition-colors">
                  {link.name}
                </Link>
              ))}
              
              <button type="button" onClick={() => { setIsMobileMenuOpen(false); openQuoteForm(); }} className="block w-full px-6 py-3 bg-accent text-accent-foreground rounded-lg font-semibold text-sm text-center hover:bg-accent/90 transition-colors mt-6">
                Get Quotation
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
