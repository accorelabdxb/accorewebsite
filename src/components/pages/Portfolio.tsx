import { ImageWithFallback } from '../figma/ImageWithFallback';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ExternalLink } from 'lucide-react';

interface PortfolioProps {
  onNavigate: (page: string) => void;
}

const categories = ['All', 'Web', 'Mobile', 'Design', 'Strategy'];

const projects = [
  {
    title: 'E-Commerce Platform',
    category: 'Web',
    year: '2025',
    description: 'A modern e-commerce platform with advanced features and seamless user experience.',
    image: 'https://images.unsplash.com/photo-1457305237443-44c3d5a30b89?w=1200&h=800&fit=crop',
    tags: ['React', 'Node.js', 'Stripe'],
  },
  {
    title: 'Healthcare Mobile App',
    category: 'Mobile',
    year: '2025',
    description: 'Telemedicine app connecting patients with healthcare providers instantly.',
    image: 'https://images.unsplash.com/photo-1629697776809-f37ceac39e77?w=1200&h=800&fit=crop',
    tags: ['React Native', 'Firebase', 'UI/UX'],
  },
  {
    title: 'Financial Dashboard',
    category: 'Web',
    year: '2024',
    description: 'Real-time financial analytics dashboard with advanced data visualization.',
    image: 'https://images.unsplash.com/photo-1642756060888-aa5f4bc4d86b?w=1200&h=800&fit=crop',
    tags: ['Next.js', 'D3.js', 'Analytics'],
  },
  {
    title: 'Fitness Tracking App',
    category: 'Mobile',
    year: '2024',
    description: 'Personal fitness companion with AI-powered workout recommendations.',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&h=800&fit=crop',
    tags: ['Flutter', 'AI/ML', 'Health'],
  },
  {
    title: 'Restaurant Booking Platform',
    category: 'Web',
    year: '2024',
    description: 'Streamlined restaurant reservation system with real-time availability.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&h=800&fit=crop',
    tags: ['Vue.js', 'GraphQL', 'Booking'],
  },
  {
    title: 'Brand Identity System',
    category: 'Design',
    year: '2024',
    description: 'Comprehensive brand identity and design system for a tech startup.',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1200&h=800&fit=crop',
    tags: ['Branding', 'Design System', 'Guidelines'],
  },
];

export function Portfolio({ onNavigate }: PortfolioProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const filteredProjects = selectedCategory === 'All' 
    ? projects 
    : projects.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-black pt-20">
      {/* Hero Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 right-1/3 w-96 h-96 bg-blue-600/10 blur-[120px]" />
        </div>
        
        <div className="relative max-w-[1600px] mx-auto px-8 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-5xl"
          >
            <div className="w-16 h-1 bg-blue-600 mb-8" />
            <h1 className="text-7xl lg:text-9xl font-bold text-white tracking-tighter leading-none mb-12">
              OUR<br />
              PORTFOLIO
            </h1>
            <p className="text-xl lg:text-2xl text-white/60 max-w-3xl leading-relaxed">
              Explore our recent work and success stories. Each project represents our commitment to excellence and innovation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter */}
      <section className="pb-16 border-t border-white/5">
        <div className="max-w-[1600px] mx-auto px-8 lg:px-16 pt-16">
          <div className="flex flex-wrap gap-4">
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 uppercase tracking-wider text-sm transition-all ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'border border-white/20 text-white/60 hover:text-white hover:border-white/40'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="pb-32">
        <div className="max-w-[1600px] mx-auto px-8 lg:px-16">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-24"
            >
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={`${selectedCategory}-${index}`}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group cursor-pointer"
                  onMouseEnter={() => setHoveredProject(index)}
                  onMouseLeave={() => setHoveredProject(null)}
                >
                  <div className="grid lg:grid-cols-12 gap-12 items-center">
                    <div className={`lg:col-span-7 ${index % 2 === 0 ? 'lg:order-1' : 'lg:order-2'}`}>
                      <div className="relative aspect-video overflow-hidden">
                        <motion.div
                          animate={{ scale: hoveredProject === index ? 1.05 : 1 }}
                          transition={{ duration: 0.6 }}
                        >
                          <ImageWithFallback
                            src={project.image}
                            alt={project.title}
                            className="w-full h-full object-cover"
                          />
                        </motion.div>
                        <div className="absolute inset-0 bg-blue-600/0 group-hover:bg-blue-600/20 transition-all duration-500" />
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: hoveredProject === index ? 1 : 0 }}
                          className="absolute inset-0 flex items-center justify-center"
                        >
                          <div className="w-16 h-16 border-2 border-white rounded-full flex items-center justify-center">
                            <ExternalLink className="w-8 h-8 text-white" />
                          </div>
                        </motion.div>
                      </div>
                    </div>

                    <div className={`lg:col-span-5 ${index % 2 === 0 ? 'lg:order-2' : 'lg:order-1'}`}>
                      <div className="flex items-center gap-6 mb-6">
                        <span className="text-white/40 text-sm uppercase tracking-wider">
                          {project.year}
                        </span>
                        <span className="text-white/40 text-sm uppercase tracking-wider">
                          {project.category}
                        </span>
                      </div>
                      
                      <h3 className="text-4xl lg:text-5xl font-bold text-white tracking-tight mb-6">
                        {project.title}
                      </h3>
                      
                      <p className="text-lg text-white/60 leading-relaxed mb-8">
                        {project.description}
                      </p>
                      
                      <div className="flex flex-wrap gap-3 mb-8">
                        {project.tags.map((tag, idx) => (
                          <span
                            key={idx}
                            className="px-4 py-2 border border-white/10 text-white/60 text-sm uppercase tracking-wider"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      
                      <div className="flex items-center gap-2 text-blue-600 group-hover:gap-4 transition-all">
                        <span className="uppercase tracking-wider text-sm">View Project</span>
                        <ArrowRight className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* CTA */}
      <section className="py-48 border-t border-white/5">
        <div className="max-w-[1600px] mx-auto px-8 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-5xl mx-auto"
          >
            <h2 className="text-6xl lg:text-8xl font-bold text-white tracking-tighter leading-none mb-12">
              LET'S CREATE<br />
              YOUR SUCCESS
            </h2>
            <p className="text-xl lg:text-2xl text-white/60 mb-16 max-w-3xl mx-auto leading-relaxed">
              Ready to bring your project to life? Let's discuss how we can help.
            </p>
            <motion.button
              onClick={() => onNavigate('contact')}
              className="px-12 py-5 bg-blue-600 text-white text-lg uppercase tracking-wider hover:bg-blue-700 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              Start a Project
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
