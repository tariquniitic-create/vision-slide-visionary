import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { optimizeImage } from '@/lib/utils.js';

const ProjectCard = ({ image, title, category, index, offset = false, onClick }) => {
  return (
    <motion.div
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className={`group block cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent rounded-2xl text-left ${offset ? 'md:mt-12' : ''}`}
    >
      <div className="relative overflow-hidden rounded-2xl aspect-[4/3] mb-4 border border-transparent group-hover:border-accent/50 group-hover:shadow-[0_8px_30px_rgba(255,255,255,0.15)] transition-all duration-500">
        <img
          src={optimizeImage(image, { w: 800, q: 65 })}
          alt={title}
          width="800"
          height="600"
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -45 }}
          whileHover={{ opacity: 1, scale: 1, rotate: 0 }}
          className="absolute top-4 right-4 w-12 h-12 rounded-full bg-accent flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-lg"
        >
          <ArrowUpRight className="w-6 h-6 text-accent-foreground" />
        </motion.div>
      </div>
      
      <div className="space-y-2 group-hover:translate-x-2 transition-transform duration-300">
        <h3 className="text-2xl font-semibold text-white group-hover:text-accent transition-colors duration-300 flex items-center gap-2">
          {title}
          <span className="w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-8 inline-block rounded-full" />
        </h3>
        <p className="text-sm font-medium text-white/50 tracking-wide uppercase group-hover:text-white/70 transition-colors duration-300">
          {category}
        </p>
      </div>
    </motion.div>
  );
};

export default ProjectCard;