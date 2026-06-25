
import React from 'react';
import { Link } from 'react-router-dom';
import SocialIcon from '@/components/SocialIcon.jsx';

const SiteBottom = () => {
  return (
    <section className="bg-background border-t border-white/10 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <a
            href="mailto:hello@uniitic.com"
            className="inline-block text-3xl md:text-4xl text-accent hover:text-accent/80 transition-colors duration-300 font-bold"
          >
            hello@uniitic.com
          </a>
        </div>

        <div className="flex justify-center space-x-4 mb-12">
          <SocialIcon platform="instagram" href="https://instagram.com" />
          <SocialIcon platform="twitter" href="https://twitter.com" />
          <SocialIcon platform="linkedin" href="https://linkedin.com" />
        </div>

        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-white/40 text-sm">
              © {new Date().getFullYear()} Uniitic Technolabs. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <a href="#privacy" className="text-white/40 hover:text-accent transition-colors duration-200 text-sm">
                Privacy Policy
              </a>
              <a href="#terms" className="text-white/40 hover:text-accent transition-colors duration-200 text-sm">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SiteBottom;
