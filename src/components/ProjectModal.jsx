import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, CheckCircle2 } from 'lucide-react';
import { cn, optimizeImage } from '@/lib/utils';

const ProjectModal = ({ isOpen, onClose, project }) => {
  // Handle body scroll lock and ESC key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-12">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.4, type: 'spring', bounce: 0.15 }}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-card border border-white/10 rounded-2xl shadow-2xl flex flex-col z-10"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-20 p-2 bg-black/50 hover:bg-black/80 text-white rounded-full backdrop-blur-md transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Hero Image */}
            <div className="relative w-full aspect-video sm:aspect-[21/9] overflow-hidden bg-muted shrink-0">
              <img
                src={optimizeImage(project.image, { w: 1400, q: 70 })}
                alt={project.title}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
            </div>

            {/* Content Body */}
            <div className="p-6 sm:p-8 md:p-10 flex-1 flex flex-col gap-8">
              {/* Header */}
              <div>
                <div className="inline-block px-3 py-1 mb-4 text-xs font-bold tracking-wider text-accent-foreground bg-accent rounded-full uppercase">
                  {project.category}
                </div>
                <h2 id="modal-title" className="text-3xl md:text-4xl font-bold text-white mb-4" style={{ letterSpacing: '-0.02em' }}>
                  {project.title}
                </h2>
              </div>

              {/* Description */}
              <div className="prose prose-invert max-w-none">
                {project.description?.map((paragraph, idx) => (
                  <p key={idx} className="text-white/70 text-lg leading-relaxed mb-4">
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Features */}
                {project.features && project.features.length > 0 && (
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-4">Key Deliverables</h3>
                    <ul className="space-y-3">
                      {project.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-white/70">
                          <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Tech Stack & Results */}
                <div className="space-y-8">
                  {project.technologies && project.technologies.length > 0 && (
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-4">Technologies</h3>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-sm text-white/80"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {project.results && (
                    <div className="p-6 bg-accent/5 border border-accent/20 rounded-xl">
                      <h3 className="text-lg font-semibold text-accent mb-2">Client Impact</h3>
                      <p className="text-white/80 leading-relaxed">{project.results}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Footer / CTA */}
              <div className="pt-8 mt-4 border-t border-white/10 flex justify-end">
                <a
                  href={project.ctaUrl || "#"}
                  className="inline-flex items-center space-x-2 px-6 py-3 bg-white text-black rounded-xl font-bold hover:bg-white/90 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  onClick={(e) => {
                    if (!project.ctaUrl) {
                      e.preventDefault();
                      // Placeholder action
                    }
                  }}
                >
                  <span>View Live Project</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;