
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Code, Palette, TrendingUp, Zap, ArrowRight } from 'lucide-react';
import ServiceCard from '@/components/ServiceCard.jsx';
import ProjectCard from '@/components/ProjectCard.jsx';
import SocialIcon from '@/components/SocialIcon.jsx';
import ClientLogos from '@/components/ClientLogos.jsx';
import ProjectModal from '@/components/ProjectModal.jsx';

const HomePage = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    // Optional: delay clearing the project so the exit animation has content
    setTimeout(() => setSelectedProject(null), 300);
  };

  const services = [
    {
      icon: Palette,
      title: 'Web Design',
      description: 'Crafting beautiful, user-centric interfaces that captivate and convert your audience.',
      variant: 'default'
    },
    {
      icon: Code,
      title: 'Development',
      description: 'Building robust, scalable web applications with cutting-edge technologies and best practices.',
      variant: 'muted'
    },
    {
      icon: TrendingUp,
      title: 'Brand Strategy',
      description: 'Developing comprehensive brand identities that resonate with your target market.',
      variant: 'accent'
    },
    {
      icon: Zap,
      title: 'Digital Marketing',
      description: 'Driving growth through data-driven marketing strategies and performance optimization.',
      variant: 'default'
    }
  ];

  const projects = [
    {
      image: 'https://images.unsplash.com/photo-1672625908918-94fb7f5f5ff8',
      title: 'SaaS Platform Redesign',
      category: 'Web Design & Development',
      description: [
        'We partnered with a leading enterprise software provider to completely reimagine their core SaaS platform. The legacy system was feature-rich but suffered from severe usability issues and an outdated aesthetic that was impacting user retention.',
        'Our approach focused on simplifying complex workflows, introducing a modern, minimalist design language, and rebuilding the frontend architecture for maximum performance and scalability.'
      ],
      features: [
        'Comprehensive UX audit and user journey mapping',
        'Creation of a scalable, accessible design system',
        'Complete frontend rewrite using modern React patterns',
        'Implementation of real-time collaborative features',
        'Optimized performance resulting in 40% faster load times'
      ],
      technologies: ['React', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'Framer Motion'],
      results: 'Post-launch, the client saw a 156% increase in user engagement and a 42% reduction in customer support tickets related to usability issues.',
      ctaUrl: null
    },
    {
      image: 'https://images.unsplash.com/photo-1617451588899-7ac8679908c7',
      title: 'Brand Identity System',
      category: 'Brand Strategy & Design System',
      description: [
        'A rapidly growing fintech startup approached us to mature their brand identity ahead of a Series B funding round. They needed a visual language that communicated trust and stability while maintaining their innovative, disruptive edge.',
        'We developed a comprehensive brand strategy, visual identity, and digital design system that positioned them as a premium, reliable partner in the financial sector.'
      ],
      features: [
        'In-depth market positioning and brand strategy',
        'New logo, typography, and color palette development',
        'Comprehensive brand guidelines and asset library',
        'Custom iconography and illustration style',
        'Figma-based digital design system for product teams'
      ],
      technologies: ['Figma', 'Design Tokens', 'Component Library', 'Storybook'],
      results: 'The new brand identity successfully supported their $45M Series B raise and accelerated enterprise partnership acquisitions by 3x.',
      ctaUrl: null
    },
    {
      image: 'https://images.unsplash.com/photo-1543148898-0a32d4cf6d1f',
      title: 'E-commerce Platform',
      category: 'Development & UX Design',
      description: [
        'A luxury direct-to-consumer brand needed a bespoke e-commerce experience that matched the quality of their physical products. Off-the-shelf solutions were limiting their ability to tell their brand story and provide a premium shopping experience.',
        'We engineered a headless commerce architecture that decoupled the frontend presentation from the backend inventory management, allowing for unparalleled creative freedom and lightning-fast performance.'
      ],
      features: [
        'Headless commerce architecture implementation',
        'Immersive product storytelling and 3D visualization',
        'Frictionless, single-page checkout experience',
        'Advanced inventory synchronization',
        'Automated personalized product recommendations'
      ],
      technologies: ['Next.js', 'Stripe', 'MongoDB', 'Tailwind CSS', 'Shopify Plus'],
      results: 'The new platform drove a 68% increase in conversion rate and a 35% higher average order value within the first quarter of launch.',
      ctaUrl: null
    },
    {
      image: 'https://images.unsplash.com/photo-1697893156187-8598ba865712',
      title: 'Analytics Dashboard',
      category: 'Digital Marketing & Analytics',
      description: [
        'A global marketing agency required a centralized dashboard to aggregate, analyze, and visualize campaign data across dozens of disparate platforms for their enterprise clients.',
        'We designed and built a powerful, intuitive analytics interface that transformed overwhelming data sets into actionable insights, complete with automated reporting and predictive modeling.'
      ],
      features: [
        'Integration with 15+ marketing and advertising APIs',
        'Real-time data processing and visualization',
        'Customizable widget-based dashboard layouts',
        'Automated PDF report generation',
        'Role-based access control for clients and internal teams'
      ],
      technologies: ['React', 'Chart.js', 'Firebase', 'Tailwind CSS', 'Google Cloud'],
      results: 'The tool saved the agency an estimated 2,000 hours annually in manual reporting and became a key selling point for acquiring new enterprise accounts.',
      ctaUrl: null
    }
  ];

  const teamAvatars = [
    {
      image: 'https://images.unsplash.com/flagged/photo-1572561701232-6c3bc9ef5aea',
      name: 'Maya Chen'
    },
    {
      image: 'https://images.unsplash.com/photo-1629919102381-979ec59c7ba9',
      name: 'Raj Patel'
    },
    {
      image: 'https://images.unsplash.com/photo-1620122303020-87ec826cf70d',
      name: 'Lucia Torres'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Uniitic Technolabs - Transform your digital presence</title>
        <meta
          name="description"
          content="Uniitic Technolabs specializes in web design, development, brand strategy, and digital marketing to elevate your business in the digital landscape."
        />
      </Helmet>

      <main className="bg-background">
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1672625908918-94fb7f5f5ff8"
              alt="Digital transformation background"
              className="w-full h-full object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="font-extrabold text-white leading-none mb-8"
              style={{
                fontSize: 'clamp(3rem, 13vw, 10rem)',
                letterSpacing: '-0.02em'
              }}
            >
              Uniitic
              <br />
              Technolabs
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl text-white/70 max-w-3xl mx-auto leading-relaxed mb-12"
            >
              We transform ambitious brands into digital powerhouses through strategic design and innovative technology
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex justify-center"
            >
              <a
                href="#services"
                className="inline-flex items-center space-x-2 px-8 py-4 bg-accent text-accent-foreground rounded-xl font-bold text-lg hover:bg-accent/90 hover:-translate-y-1 hover:shadow-[0_8px_25px_rgba(149,252,137,0.3)] transition-all duration-300 active:scale-[0.98] group focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                <span>Explore our work</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="absolute bottom-8 left-8 flex items-center space-x-3 z-10"
          >
            <div className="flex -space-x-3">
              {teamAvatars.map((avatar, index) => (
                <div
                  key={index}
                  className="w-12 h-12 rounded-xl border-2 border-background shadow-sm overflow-hidden"
                >
                  <img
                    src={avatar.image}
                    alt={avatar.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
            <span className="text-sm text-white/60 font-medium">Trusted by 200+ brands</span>
          </motion.div>

          <motion.a
            href="mailto:hello@uniitic.com"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="absolute bottom-8 right-8 text-white/60 hover:text-accent hover:-translate-y-0.5 transition-all duration-300 z-10 font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent rounded-sm"
          >
            hello@uniitic.com
          </motion.a>
        </section>

        <ClientLogos />

        <section id="services" className="py-24 bg-background relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-1 bg-accent rounded-b-full opacity-50" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <p className="text-accent font-bold mb-4 tracking-wider uppercase text-sm">Our Services</p>
              <h2
                className="text-4xl md:text-5xl font-bold text-white mb-6"
                style={{ letterSpacing: '-0.02em' }}
              >
                Why choose Uniitic for your
                <br />
                digital transformation?
              </h2>
              <p className="text-xl text-white/60 max-w-2xl mx-auto leading-relaxed">
                We combine strategic thinking with creative execution to deliver exceptional digital experiences
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {services.map((service, index) => (
                <ServiceCard
                  key={index}
                  icon={service.icon}
                  title={service.title}
                  description={service.description}
                  index={index}
                  variant={service.variant}
                />
              ))}
            </div>
          </div>
        </section>

        <section id="work" className="py-24 bg-background relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-1 bg-accent rounded-b-full opacity-50" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-16"
            >
              <h2
                className="text-4xl md:text-5xl font-bold text-white mb-4"
                style={{ letterSpacing: '-0.02em' }}
              >
                Selected Work
              </h2>
              <p className="text-xl text-white/60 max-w-2xl leading-relaxed">
                A showcase of our recent projects that pushed boundaries and delivered results
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {projects.map((project, index) => (
                <ProjectCard
                  key={index}
                  image={project.image}
                  title={project.title}
                  category={project.category}
                  index={index}
                  offset={index % 2 === 1}
                  onClick={() => handleOpenModal(project)}
                />
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="py-32 bg-background border-t border-white/5 relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-1 bg-accent rounded-b-full opacity-50" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2
                className="text-5xl md:text-7xl font-extrabold text-white mb-8"
                style={{ letterSpacing: '-0.02em' }}
              >
                LET'S WORK
                <br />
                TOGETHER
              </h2>
              <a
                href="mailto:hello@uniitic.com"
                className="inline-block text-2xl md:text-3xl text-accent hover:text-accent/80 hover:-translate-y-1 transition-all duration-300 font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent rounded-sm border-b-2 border-transparent hover:border-accent/50 pb-1"
              >
                hello@uniitic.com
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex justify-center space-x-4 mb-16"
            >
              <SocialIcon platform="instagram" href="https://instagram.com" />
              <SocialIcon platform="twitter" href="https://twitter.com" />
              <SocialIcon platform="linkedin" href="https://linkedin.com" />
            </motion.div>

            <div className="border-t border-white/10 pt-8">
              <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                <p className="text-white/40 text-sm">
                  © 2026 Uniitic Technolabs. All rights reserved.
                </p>
                <div className="flex space-x-6">
                  <a
                    href="#privacy"
                    className="text-white/40 hover:text-accent hover:underline transition-colors duration-200 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-sm"
                  >
                    Privacy Policy
                  </a>
                  <a
                    href="#terms"
                    className="text-white/40 hover:text-accent hover:underline transition-colors duration-200 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-sm"
                  >
                    Terms of Service
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <ProjectModal isOpen={isModalOpen} onClose={handleCloseModal} project={selectedProject} />
      </main>
    </>
  );
};

export default HomePage;
