
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Code2, Globe, Smartphone, Palette, Printer, Boxes, Megaphone,
  ArrowRight, ArrowUpRight, Sparkles, Rocket, ShieldCheck, Clock, Zap,
  Search, Lightbulb, Wrench, MonitorPlay, Quote, Star,
  Factory, Recycle, FlaskConical, HeartPulse, Building2
} from 'lucide-react';
import ProjectCard from '@/components/ProjectCard.jsx';
import ClientLogos from '@/components/ClientLogos.jsx';
import ProjectModal from '@/components/ProjectModal.jsx';
import { optimizeImage } from '@/lib/utils.js';

const HomePage = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedProject(null), 300);
  };

  const services = [
    {
      icon: Globe,
      title: 'Website Development',
      description: 'Fast & SEO-friendly websites. We build everything from basic landing pages tocomplex e-commerce stores.',
      path: '/services/website-development',
      span: 'lg:col-span-2'
    },
    {
      icon: Code2,
      title: 'Software Development',
      description: 'Custom software & SaaS platforms built specifically to help your business run smoothly and scale.',
      path: '/services/software-development'
    },
    {
      icon: Smartphone,
      title: 'App Development',
      description: 'High-performing mobile apps for both Android & iOS built to give users a flawless experience.',
      path: '/services/app-development'
    },
    {
      icon: Palette,
      title: 'Branding',
      description: 'Memorable logos & complete brand identity kits that make your business stand out instantly.',
      path: '/services/branding'
    },
    {
      icon: Megaphone,
      title: 'Digital Marketing',
      description: 'Data-driven SEO & paid ad campaigns designed to bring you real traffic & revenue',
      path: '/services/digital-marketing'
    },
    {
      icon: Printer,
      title: 'Printing',
      description: 'High-quality physical marketing materials including smart NFC business cards, large banners, & custom standees.',
      path: '/services/printing'
    },
    {
      icon: Boxes,
      title: 'Exhibition Stall',
      description: 'Custom 3D stall designs & full fabrication setups that grab attention at any trade show.',
      path: '/services/exhibition-stall',
      span: 'lg:col-span-2'
    }
  ];

  const stats = [
    { value: '200+', label: 'Brands served' },
    { value: '7', label: 'Service verticals' },
    { value: '10+', label: 'Years of expertise' },
    { value: '98%', label: 'Client retention' }
  ];

  const advantages = [
    { icon: Rocket, title: 'Fast delivery', description: 'Clear timelines so your project launches right on schedule.' },
    { icon: ShieldCheck, title: 'Reliable & secure', description: 'Safe and stable code to protect your business data.' },
    { icon: Zap, title: 'Modern tech stack', description: 'We use the latest tools to keep you ahead.' },
    { icon: Clock, title: 'Dedicated support', description: 'A reliable team ready to help after your launch.' }
  ];

  const industries = [
    { icon: Factory, name: 'Plastic Industry', description: 'Custom digital tools for manufacturing & processing plants.', path: '/services/industry/plastic-industry' },
    { icon: Recycle, name: 'Rotomoulding Industry', description: 'Specialized software to streamline your daily rotomoulding operations.', path: '/services/industry/rotomoulding-industry' },
    { icon: FlaskConical, name: 'Chemical Industry', description: 'Secure & compliant platforms built for chemical distributors.', path: '/services/industry/chemical-industry' },
    { icon: HeartPulse, name: 'Health Care Industry', description: 'Safe patient portals & applications for medical providers.', path: '/services/industry/health-care-industry' },
    { icon: Building2, name: 'Real Estate Industry', description: 'Property management tools and CRM systems for growing agencies.', path: '/services/industry/real-estate-industry' }
  ];



  const process = [
    { icon: Search, step: '01', title: 'Research', description: 'We study your business and competitors to create a clear strategy tailored to your market.' },
    { icon: Lightbulb, step: '02', title: 'Concept', description: 'We turn your ideas into visual designs and a clear roadmap for the entire build.' },
    { icon: Wrench, step: '03', title: 'Development', description: 'Our team writes clean code to build custom software and websites that perform incredibly well.' },
    { icon: MonitorPlay, step: '04', title: 'Launch & Support', description: 'We launch your project and provide ongoing support to keep everything running smoothly over time' }
  ];

  const testimonials = [
    { quote: 'Uniitic rebuilt our website and managed our SEO campaigns. Our organic leads doubled within four months. They are a truly reliable digital partner.', name: 'Rahul Mehta', role: 'Founder, Plastics Manufacturer' },
    { quote: 'From branding to packaging, their design team understood our vision instantly. The new brand identity completely changed how our customers see us.', name: 'Priya Sharma', role: 'Marketing Head, Healthcare Brand' },
    { quote: 'Their custom ERP software streamlined our entire daily operation. The team is professional, highly responsive, and genuinely invested in our success.', name: 'Amit Patel', role: 'Director, Chemical Industry' }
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
    { image: 'https://images.unsplash.com/flagged/photo-1572561701232-6c3bc9ef5aea', name: 'Maya Chen' },
    { image: 'https://images.unsplash.com/photo-1629919102381-979ec59c7ba9', name: 'Raj Patel' },
    { image: 'https://images.unsplash.com/photo-1620122303020-87ec826cf70d', name: 'Lucia Torres' }
  ];

  const fadeUp = {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-80px' },
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  };

  return (
    <>
      <Helmet>
        <title>Best Digital Marketing Agency| Grow Online</title>
        <meta
          name="description"
          content="Looking for a top digital marketing company in India? Get expert digital marketing services ahmedabad businesses trust to scale leads, ROI, and traffic."
        />
      </Helmet>

      <main className="bg-background overflow-hidden">
        {/* ============== HERO ============== */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          {/* Layered background */}
          <div className="absolute inset-0 z-0">
            <div
              className="absolute inset-0 opacity-[0.18]"
              style={{
                backgroundImage:
                  'linear-gradient(hsl(var(--accent)/0.25) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--accent)/0.25) 1px, transparent 1px)',
                backgroundSize: '64px 64px',
                maskImage: 'radial-gradient(ellipse 70% 60% at 50% 40%, black 30%, transparent 75%)',
                WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 40%, black 30%, transparent 75%)'
              }}
            />
            <motion.div
              aria-hidden
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.4, ease: 'easeOut' }}
              className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full blur-[120px]"
              style={{ background: 'radial-gradient(circle, hsl(var(--accent)/0.35) 0%, transparent 70%)' }}
            />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full border border-accent/30 bg-accent/10 text-accent text-sm font-medium backdrop-blur-sm"
            >
              <Sparkles className="w-4 h-4" />
              The Web Development & Digital Marketing Agency Ahmedabad Trusts.
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-extrabold text-white leading-[0.95] mb-8"
              style={{ fontSize: 'clamp(3rem, 11vw, 9rem)', letterSpacing: '-0.03em' }}
            >
              Uniitic
              <br />
              <span className="bg-gradient-to-r from-accent via-white to-accent bg-[length:200%_auto] bg-clip-text text-transparent">
                Technolabs
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="text-lg md:text-2xl text-white/70 max-w-3xl mx-auto leading-relaxed mb-12"
            >
              We build custom websites, apps, and software. Then we use SEO and performance marketing to put them in front of your customers. Everything you need to grow is right here.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <a
                href="#services"
                className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-accent-foreground rounded-xl font-bold text-lg hover:bg-accent/90 hover:-translate-y-1 hover:shadow-[0_8px_30px_hsl(var(--accent)/0.45)] transition-all duration-300 active:scale-[0.98] group"
              >
                <span>Explore our services</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-lg border border-white/15 text-white hover:border-accent hover:text-accent hover:-translate-y-1 transition-all duration-300"
              >
                Get a quotation
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.55 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto mt-20"
            >
              {stats.map((s) => (
                <div key={s.label} className="text-center">
                  <div className="text-3xl md:text-4xl font-extrabold text-white">{s.value}</div>
                  <div className="text-sm text-white/50 mt-1">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="absolute bottom-8 left-8 hidden md:flex items-center space-x-3 z-10 group cursor-pointer"
          >
            <div className="flex -space-x-3 group-hover:space-x-2 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
              {teamAvatars.map((avatar, index) => (
                <div
                  key={index}
                  className="w-12 h-12 rounded-xl border-2 border-background shadow-sm overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                  style={{ zIndex: teamAvatars.length - index }}
                >
                  <img src={optimizeImage(avatar.image, { w: 96, q: 60 })} alt={avatar.name} width="48" height="48" loading="lazy" decoding="async" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            <span className="text-sm text-white/60 font-medium group-hover:text-white transition-colors duration-300">Trusted by 200+ brands</span>
          </motion.div>

        </section>

        <ClientLogos />

        {/* ============== SERVICES ============== */}
        <section id="services" className="py-24 bg-background relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div {...fadeUp} className="text-center mb-16">
              <p className="text-accent font-bold mb-4 tracking-wider uppercase text-sm">OUR SERVICES</p>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6" style={{ letterSpacing: '-0.02em' }}>
                One team for all your digital needs
              </h2>
              <p className="text-xl text-white/60 max-w-2xl mx-auto leading-relaxed">
                We take care of everything from custom coding to final printed materials. Browse the services that will build and grow your brand.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <motion.div
                    key={service.path}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                    className={service.span || ''}
                  >
                    <Link
                      to={service.path}
                      className="group relative flex flex-col h-full p-8 rounded-2xl bg-card border border-white/5 overflow-hidden hover:border-accent/60 hover:-translate-y-1 hover:shadow-[0_12px_40px_hsl(var(--accent)/0.15)] transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      <div
                        className="absolute -top-16 -right-16 w-40 h-40 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                        style={{ background: 'radial-gradient(circle, hsl(var(--accent)/0.35), transparent 70%)' }}
                      />
                      <div className="relative w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent group-hover:scale-110 transition-all duration-300">
                        <Icon className="w-7 h-7 text-accent group-hover:text-accent-foreground transition-colors duration-300" />
                      </div>
                      <h3 className="relative text-xl font-semibold text-white mb-3 group-hover:text-accent transition-colors duration-300">
                        {service.title}
                      </h3>
                      <p className="relative text-white/60 leading-relaxed group-hover:text-white/80 transition-colors duration-300 mb-6">
                        {service.description}
                      </p>
                      <span className="relative mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                        Learn more
                        <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ============== INDUSTRIES ============== */}
        <section id="industries" className="py-24 bg-background relative overflow-hidden">
          {/* ambient glow */}
          <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px]" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <motion.div {...fadeUp} className="text-center mb-16">
              <p className="text-accent font-bold mb-4 tracking-wider uppercase text-sm">INDUSTRIES WE SERVE</p>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6" style={{ letterSpacing: '-0.02em' }}>
                Custom digital solutions for your sector
              </h2>
              <p className="text-xl text-white/60 max-w-2xl mx-auto leading-relaxed">
                We build specialized software and websites for the industries driving today's market.
              </p>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {industries.map((ind, index) => {
                const Icon = ind.icon;
                return (
                  <motion.div
                    key={ind.name}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                  >
                    <Link
                      to={ind.path}
                      className="group relative flex flex-col items-center text-center h-full p-8 rounded-2xl bg-card border border-black/[0.06] dark:border-white/5 shadow-sm hover:shadow-[0_20px_40px_-16px_hsl(var(--accent)/0.35)] hover:border-accent/40 hover:-translate-y-1.5 transition-[transform,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] overflow-hidden"
                    >
                      {/* soft gradient wash */}
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-accent/0 via-accent/0 to-accent/[0.07] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      {/* moving sheen */}
                      <div className="pointer-events-none absolute -inset-x-10 -top-20 h-40 rotate-12 bg-gradient-to-r from-transparent via-white/10 dark:via-white/[0.07] to-transparent -translate-x-full group-hover:translate-x-[250%] transition-transform duration-700 ease-out" />
                      <div className="relative w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-5 ring-1 ring-inset ring-accent/10 group-hover:bg-accent/20 group-hover:ring-accent/30 group-hover:scale-110 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
                        <Icon className="w-7 h-7 text-accent transition-transform duration-500 group-hover:-rotate-6" />
                      </div>
                      <h3 className="relative text-base font-semibold text-white mb-2 transition-colors duration-300">{ind.name}</h3>
                      <p className="relative leading-relaxed text-sm" style={{ color: '#FFFFFF8C' }}>{ind.description}</p>
                      <span className="relative mt-4 inline-flex items-center gap-1 text-accent text-sm font-medium translate-y-1 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                        Explore <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </Link>

                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>



        {/* ============== WHY CHOOSE US ============== */}
        <section id="about" className="py-24 bg-[#0a0a0a] border-y border-white/5 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div {...fadeUp} className="text-center mb-16">
              <p className="text-accent font-bold mb-4 tracking-wider uppercase text-sm">Why Uniitic</p>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6" style={{ letterSpacing: '-0.02em' }}>
                We build digital products that actually perform
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {advantages.map((adv, index) => {
                const Icon = adv.icon;
                return (
                  <motion.div
                    key={adv.title}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                    className="p-8 rounded-2xl bg-card border border-white/5 hover:border-accent/40 transition-colors duration-300"
                  >
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-5">
                      <Icon className="w-6 h-6 text-accent" />
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">{adv.title}</h3>
                    <p className="text-white/55 leading-relaxed text-sm">{adv.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ============== PROCESS ============== */}
        <section className="py-24 bg-background relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div {...fadeUp} className="text-center mb-16">
              <p className="text-accent font-bold mb-4 tracking-wider uppercase text-sm">How we work</p>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6" style={{ letterSpacing: '-0.02em' }}>
                A clear process for every project
              </h2>
              <p className="text-xl text-white/60 max-w-2xl mx-auto leading-relaxed">
                A simple and transparent workflow that turns your ideas into a fully functioning digital reality.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {process.map((p, index) => {
                const Icon = p.icon;
                return (
                  <motion.div
                    key={p.step}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                    className="relative p-8 rounded-2xl bg-card border border-white/5 hover:border-accent/40 transition-colors duration-300"
                  >
                    <span className="absolute top-6 right-6 text-5xl font-extrabold text-white/5">{p.step}</span>
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-5">
                      <Icon className="w-6 h-6 text-accent" />
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">{p.title}</h3>
                    <p className="text-white/55 leading-relaxed text-sm">{p.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>


        <section id="work" className="py-24 bg-background relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div {...fadeUp} className="mb-16">
              <p className="text-accent font-bold mb-4 tracking-wider uppercase text-sm">Portfolio</p>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ letterSpacing: '-0.02em' }}>
                Selected Work
              </h2>
              <p className="text-xl text-white/60 max-w-2xl leading-relaxed">
                A showcase of recent projects that pushed boundaries and delivered results.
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

        {/* ============== TESTIMONIALS ============== */}
        <section className="py-24 bg-[#0a0a0a] border-y border-white/5 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div {...fadeUp} className="text-center mb-16">
              <p className="text-accent font-bold mb-4 tracking-wider uppercase text-sm">Testimonials</p>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6" style={{ letterSpacing: '-0.02em' }}>
                Real results for growing brands
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((t, index) => (
                <motion.div
                  key={t.name}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="flex flex-col p-8 rounded-2xl bg-card border border-white/5"
                >
                  <Quote className="w-9 h-9 text-accent/40 mb-4" />
                  <p className="text-white/75 leading-relaxed mb-6 flex-1">"{t.quote}"</p>
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-accent fill-accent" />
                    ))}
                  </div>
                  <div>
                    <div className="text-white font-semibold">{t.name}</div>
                    <div className="text-white/50 text-sm">{t.role}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>


        <section id="contact" className="py-24 bg-background border-t border-white/5 relative overflow-hidden">
          <div
            aria-hidden
            className="absolute bottom-[-30%] left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full blur-[140px]"
            style={{ background: 'radial-gradient(circle, hsl(var(--accent)/0.22) 0%, transparent 70%)' }}
          />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              <h2 className="text-5xl md:text-7xl font-extrabold mb-6" style={{ letterSpacing: '-0.02em' }} aria-label="Let's build your next digital product">
                {['Let\'s build', 'your next', 'digital product'].map((line, lineIdx) => (
                  <span key={lineIdx} className="block">
                    {line.split('').map((char, i) => (
                      <motion.span
                        key={`${lineIdx}-${i}`}
                        className="inline-block bg-gradient-to-r from-white via-accent to-white bg-[length:200%_auto] bg-clip-text text-transparent"
                        initial={{ opacity: 0, y: 40, rotateX: -90 }}
                        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: (lineIdx * 10 + i) * 0.03, ease: [0.22, 1, 0.36, 1] }}
                        style={{ whiteSpace: char === ' ' ? 'pre' : 'normal' }}
                      >
                        {char === ' ' ? '\u00A0' : char}
                      </motion.span>
                    ))}
                  </span>
                ))}
              </h2>
              <p className="text-lg text-white/60 max-w-xl mx-auto mb-8">
                Tell us about your project and our team will get back to you within one business day.
              </p>
              <a
                href="mailto:info@uniitictechnolabs.com"
                className="inline-block text-2xl md:text-3xl text-accent hover:text-accent/80 hover:-translate-y-1 transition-all duration-300 font-bold border-b-2 border-transparent hover:border-accent/50 pb-1"
              >
                info@uniitictechnolabs.com
              </a>
              <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 mt-8 text-white/60">
                <a href="tel:+919998009105" className="hover:text-accent transition-colors font-medium">+91 99980 09105</a>
                <span className="hidden sm:inline text-white/20">|</span>
                <a href="tel:+919638448530" className="hover:text-accent transition-colors font-medium">+91 96384 48530</a>
              </div>
            </motion.div>
          </div>
        </section>

        <ProjectModal isOpen={isModalOpen} onClose={handleCloseModal} project={selectedProject} />
      </main>
    </>
  );
};

export default HomePage;
