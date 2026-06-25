
import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, MapPin, Phone, Send, Facebook, Twitter, Linkedin, Youtube, Instagram } from 'lucide-react';
import uniiticLogo from '@/assets/uniitic-logo.svg';

const ourServices = [
  { name: 'Digital Marketing', path: '/services/digital-marketing' },
  { name: 'SEO Services', path: '/services/digital-marketing/seo-service' },
  { name: 'Local SEO Services', path: '/services/digital-marketing/local-seo-service' },
  { name: 'Website Development', path: '/services/website-development' },
  { name: 'Software Development', path: '/services/software-development' },
  { name: 'App Development', path: '/services/app-development' },
  { name: 'Branding', path: '/services/branding' },
  { name: 'Printing', path: '/services/printing' },
];

const importantLinks = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/#about' },
  { name: 'Contact Us', path: '/#contact' },
  { name: 'Our Work', path: '/#work' },
  { name: 'Industry Solutions', path: '/services/industry' },
  { name: 'Exhibition Stall', path: '/services/exhibition-stall' },
];

const socials = [
  { icon: Facebook, href: 'https://facebook.com', label: 'Facebook' },
  { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
  { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
  { icon: Youtube, href: 'https://youtube.com', label: 'YouTube' },
  { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
];

const Footer = () => {
  return (
    <footer className="bg-background border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <img src={uniiticLogo} alt="Uniitic Technolabs" className="h-12 w-auto mb-6" />
            <p className="text-white/60 leading-relaxed text-sm mb-6">
              Uniitic Technolabs is a digital agency offering web design, development,
              branding, and marketing services that help businesses grow online.
            </p>
            <div className="flex items-center gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 flex items-center justify-center rounded-lg border border-white/10 text-white/60 hover:text-accent hover:border-accent/40 transition-colors"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Our Services */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Our Services</h3>
            <ul className="space-y-3">
              {ourServices.map((s) => (
                <li key={s.path}>
                  <Link
                    to={s.path}
                    className="flex items-center gap-2 text-white/60 hover:text-accent transition-colors text-sm group"
                  >
                    <ChevronRight size={16} className="text-accent shrink-0" />
                    <span>{s.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Important Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Important Link</h3>
            <ul className="space-y-3">
              {importantLinks.map((s) => (
                <li key={s.name}>
                  <Link
                    to={s.path}
                    className="flex items-center gap-2 text-white/60 hover:text-accent transition-colors text-sm"
                  >
                    <ChevronRight size={16} className="text-accent shrink-0" />
                    <span>{s.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-white/60 text-sm">
                <MapPin size={20} className="text-accent shrink-0 mt-0.5" />
                <span>Plot No. 28, Shakriba Estate, Vatva GIDC, Phase IV, Ahmedabad, Gujarat - 382445.</span>
              </li>
              <li className="flex items-center gap-3 text-white/60 text-sm">
                <Phone size={20} className="text-accent shrink-0" />
                <div className="flex flex-col">
                  <a href="tel:+919998009105" className="hover:text-accent transition-colors">+91 99980 09105</a>
                  <a href="tel:+919638448530" className="hover:text-accent transition-colors">+91 96384 48530</a>
                </div>
              </li>
              <li className="flex items-center gap-3 text-white/60 text-sm">
                <Send size={20} className="text-accent shrink-0" />
                <a href="mailto:info@uniitictechnolabs.com" className="hover:text-accent transition-colors break-all">
                  info@uniitictechnolabs.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 text-center">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} Uniitic Technolabs. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
