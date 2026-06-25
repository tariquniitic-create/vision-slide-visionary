import React from 'react';
import { Instagram, Twitter, Linkedin, Globe } from 'lucide-react';

const SocialIcon = ({ platform, href }) => {
  const icons = {
    instagram: Instagram,
    twitter: Twitter,
    linkedin: Linkedin,
    website: Globe
  };

  const Icon = icons[platform.toLowerCase()];

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:bg-accent hover:text-accent-foreground hover:border-accent hover:-translate-y-1 hover:shadow-[0_4px_14px_rgba(255,255,255,0.3)] transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      aria-label={platform}
    >
      <Icon className="w-5 h-5" />
    </a>
  );
};

export default SocialIcon;