import React from 'react';
import { Figma, Github, Gitlab, Chrome, Codepen, Codesandbox, Slack, Trello, Framer, Dribbble } from 'lucide-react';

const logos = [
  { icon: Figma, name: 'Figma' },
  { icon: Github, name: 'GitHub' },
  { icon: Gitlab, name: 'GitLab' },
  { icon: Chrome, name: 'Chrome' },
  { icon: Codepen, name: 'CodePen' },
  { icon: Codesandbox, name: 'CodeSandbox' },
  { icon: Slack, name: 'Slack' },
  { icon: Trello, name: 'Trello' },
  { icon: Framer, name: 'Framer' },
  { icon: Dribbble, name: 'Dribbble' },
];

const ClientLogos = () => {
  return (
    <section className="w-full bg-[#0a0a0a] py-16 border-y border-white/5 overflow-hidden relative group">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 text-center">
        <p className="text-sm font-medium text-white/40 uppercase tracking-widest">
          Trusted by innovative teams worldwide
        </p>
      </div>
      
      <div className="flex relative w-full overflow-hidden">
        {/* Gradient Masks for smooth fade on edges */}
        <div className="absolute inset-y-0 left-0 w-24 md:w-48 bg-gradient-to-r from-[#0a0a0a] to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 md:w-48 bg-gradient-to-l from-[#0a0a0a] to-transparent z-10 pointer-events-none" />
        
        {/* Marquee Container */}
        <div className="flex w-max group-hover:[animation-play-state:paused] motion-reduce:[animation-play-state:paused]">
          {/* First Set */}
          <div className="flex shrink-0 animate-marquee items-center justify-around min-w-full">
            {logos.map((logo, index) => {
              const Icon = logo.icon;
              return (
                <div 
                  key={`logo-1-${index}`} 
                  className="flex items-center justify-center mx-8 md:mx-16 transition-all duration-300"
                  title={logo.name}
                >
                  <Icon 
                    className="w-8 h-8 md:w-10 md:h-10 text-white/30 hover:text-white hover:scale-110 transition-all duration-300 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent rounded-sm" 
                    aria-label={logo.name} 
                    tabIndex={0}
                  />
                </div>
              );
            })}
          </div>
          {/* Second Set (Duplicate for seamless loop) */}
          <div className="flex shrink-0 animate-marquee items-center justify-around min-w-full" aria-hidden="true">
            {logos.map((logo, index) => {
              const Icon = logo.icon;
              return (
                <div 
                  key={`logo-2-${index}`} 
                  className="flex items-center justify-center mx-8 md:mx-16 transition-all duration-300"
                  title={logo.name}
                >
                  <Icon 
                    className="w-8 h-8 md:w-10 md:h-10 text-white/30 hover:text-white hover:scale-110 transition-all duration-300 cursor-pointer" 
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientLogos;