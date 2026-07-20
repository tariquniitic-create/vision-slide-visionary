
import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, MapPin, Phone, Send, Facebook, Linkedin, Youtube, Instagram } from 'lucide-react';
import uniiticLogo from '@/assets/uniitic-logo.svg';
import { siteContent } from '@/content/site';

const socialIcons = {
  facebook: Facebook,
  linkedin: Linkedin,
  youtube: Youtube,
  instagram: Instagram,
};

const Footer = () => {
  const { contact, brand, services, footerImportantLinks } = siteContent;

  return (
    <footer className="bg-background border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <img src={uniiticLogo} alt={brand.name} className="h-12 w-auto mb-6" />
            <p className="text-white/60 leading-relaxed text-sm mb-6">
              {brand.tagline}
            </p>
            <div className="flex items-center gap-3">
              {Object.entries(contact.socials).map(([key, href]) => {
                const Icon = socialIcons[key];
                if (!Icon) return null;
                return (
                  <a
                    key={key}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={key}
                    className="w-9 h-9 flex items-center justify-center rounded-lg border border-white/10 text-white/60 hover:text-accent hover:border-accent/40 transition-colors"
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Our Services */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Our Services</h3>
            <ul className="space-y-3">
              {services.map((s) => (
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
              {footerImportantLinks.map((s) => (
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
                <span>{contact.address}</span>
              </li>
              <li className="flex items-center gap-3 text-white/60 text-sm">
                <Phone size={20} className="text-accent shrink-0" />
                <div className="flex flex-col">
                  {contact.phones.map((p) => (
                    <a key={p.tel} href={`tel:${p.tel}`} className="hover:text-accent transition-colors">
                      {p.label}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-center gap-3 text-white/60 text-sm">
                <Send size={20} className="text-accent shrink-0" />
                <a href={`mailto:${contact.email}`} className="hover:text-accent transition-colors break-all">
                  {contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
