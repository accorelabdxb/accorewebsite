import {
  ArrowRight,
  Code,
  Smartphone,
  Palette,
  TrendingUp,
} from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { useState } from "react";
import { motion } from "motion/react";

// Import your GIF - Update the filename to match your actual GIF file
import bgVideo from "../../assets/bg-video.mp4";

interface HomeProps {
  onNavigate: (page: string) => void;
}

const services = [
  {
    icon: Code,
    title: "Web Development",
    description:
      "Custom web applications built with modern technologies and best practices.",
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    description:
      "Native and cross-platform mobile applications for iOS and Android.",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description:
      "User-centered design that creates delightful digital experiences.",
  },
  {
    icon: TrendingUp,
    title: "Product Strategy",
    description:
      "Strategic planning and execution to bring your product vision to life.",
  },
];

const portfolioProjects = [
  {
    title: "E-Commerce Platform",
    category: "Digital Commerce",
    year: "2025",
    image:
      "https://images.unsplash.com/photo-1457305237443-44c3d5a30b89?w=1200&h=800&fit=crop",
  },
  {
    title: "Healthcare App",
    category: "Mobile Experience",
    year: "2025",
    image:
      "https://images.unsplash.com/photo-1629697776809-f37ceac39e77?w=1200&h=800&fit=crop",
  },
  {
    title: "Financial Dashboard",
    category: "Data Visualization",
    year: "2024",
    image:
      "https://images.unsplash.com/photo-1642756060888-aa5f4bc4d86b?w=1200&h=800&fit=crop",
  },
];

// Commenting out the stats array
// const stats = [
//   { number: "100+", label: "Projects Delivered" },
//   { number: "50+", label: "Happy Clients" },
//   { number: "5+", label: "Years Experience" },
//   { number: "15+", label: "Team Members" },
// ];

const testimonials = [
  {
    quote:
      "Accore Lab transformed our vision into a stunning digital product. Their attention to detail and technical expertise is unmatched.",
    author: "Sarah Johnson",
    role: "CEO, TechStart Inc",
  },
  {
    quote:
      "Working with Accore Lab was a game-changer for our business. They delivered beyond our expectations.",
    author: "Michael Chen",
    role: "Founder, FinanceFlow",
  },
];

export function Home({ onNavigate }: HomeProps) {
  const [hoveredProject, setHoveredProject] = useState<
    number | null
  >(null);

  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center relative overflow-hidden pt-20">
        {/* Geometric Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-blue-600/10 blur-[120px]" />
          <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-blue-800/10 blur-[120px]" />
        </div>

        <div className="relative max-w-[1600px] mx-auto px-8 lg:px-16 w-full">
          <div className="grid lg:grid-cols-1 gap-16 items-center">
            <div className="absolute z-999">
              {/* Left Column - Text Content */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="space-y-12"
              >

                <h1 className="text-7xl lg:text-8xl xl:text-6xl font-semibold tracking-tighter leading-none text-white ">
                  We build products
                  <br />
                  <span className="text-white/40">
                    that move businesses
                  </span>
                  <br />
                  forward
                </h1>

                <p className="text-xl lg:text-2xl text-white/60 max-w-2xl leading-relaxed">
                  We create innovative digital products that
                  transform businesses through cutting-edge
                  technology and exceptional design.
                </p>


                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="flex flex-wrap gap-6"
                >
                  <motion.button
                    onClick={() => onNavigate("contact")}
                    className="px-8 py-4 bg-blue-600 text-white uppercase tracking-wider hover:bg-blue-700 transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Start a Project
                  </motion.button>
                  <motion.button
                    onClick={() => onNavigate("portfolio")}
                    className="px-8 py-4 border border-white/20 text-white uppercase tracking-wider hover:bg-white/5 transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    View Work
                  </motion.button>
                </motion.div>
              </motion.div>
            </div>
            <div>
              {/* Right Column - GIF Image */}
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.8,
                  ease: [0.22, 1, 0.36, 1],
                  delay: 0.3,
                }}
                className="block"
              >
                <video
                  src={bgVideo}
                  autoPlay
                  loop
                  muted
                  className="w-full h-100 object-cover"
                />
              </motion.div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{
              repeat: Infinity,
              duration: 2,
              ease: "easeInOut",
            }}
            className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center pt-2"
          >
            <div className="w-1 h-2 bg-white/40 rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* Stats Section */}
      {/* <section className="py-32 border-t border-white/5">
        <div className="max-w-[1600px] mx-auto px-8 lg:px-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
                className="text-center"
              >
                <div className="text-6xl lg:text-7xl font-bold text-white mb-4">
                  {stat.number}
                </div>
                <div className="text-white/40 uppercase tracking-wider text-sm">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Services Section */}
      <section className="py-32 border-t border-white/5">
        <div className="max-w-[1600px] mx-auto px-8 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-24"
          >
            <div className="w-16 h-1 bg-blue-600 mb-8" />
            <h2 className="text-5xl lg:text-7xl font-bold text-white tracking-tighter mb-6">
              WHAT WE DO
            </h2>
            <p className="text-xl text-white/60 max-w-3xl">
              Comprehensive digital services tailored to your
              business needs
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
                className="group p-12 border border-white/5 hover:border-blue-600/50 transition-all duration-500"
                whileHover={{ y: -8 }}
              >
                <service.icon className="w-12 h-12 text-blue-600 mb-8" />
                <h3 className="text-3xl font-bold text-white mb-4">
                  {service.title}
                </h3>
                <p className="text-white/60 text-lg leading-relaxed mb-8">
                  {service.description}
                </p>
                <div className="flex items-center gap-2 text-blue-600 group-hover:gap-4 transition-all">
                  <span className="uppercase tracking-wider text-sm">
                    Learn More
                  </span>
                  <ArrowRight className="w-5 h-5" />
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-16 text-center"
          >
            <motion.button
              onClick={() => onNavigate("services")}
              className="px-8 py-4 border border-white/20 text-white uppercase tracking-wider hover:bg-white/5 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              All Services
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-32 border-t border-white/5">
        <div className="max-w-[1600px] mx-auto px-8 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-24"
          >
            <div className="w-16 h-1 bg-blue-600 mb-8" />
            <h2 className="text-5xl lg:text-7xl font-bold text-white tracking-tighter mb-6">
              FEATURED WORK
            </h2>
            <p className="text-xl text-white/60 max-w-3xl">
              Showcasing our recent projects and success stories
            </p>
          </motion.div>

          <div className="space-y-8">
            {portfolioProjects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
                className="group cursor-pointer"
                onMouseEnter={() => setHoveredProject(index)}
                onMouseLeave={() => setHoveredProject(null)}
                whileHover={{ x: 20 }}
              >
                <div className="grid lg:grid-cols-12 gap-8 items-center border-t border-white/5 pt-8">
                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex items-center gap-6">
                      <span className="text-white/40 text-sm uppercase tracking-wider">
                        {project.year}
                      </span>
                      <span className="text-white/40 text-sm uppercase tracking-wider">
                        {project.category}
                      </span>
                    </div>
                    <h3 className="text-4xl lg:text-6xl font-bold text-white tracking-tight">
                      {project.title}
                    </h3>
                  </div>
                  <div className="lg:col-span-5 relative aspect-video overflow-hidden">
                    <motion.div
                      animate={{
                        scale:
                          hoveredProject === index ? 1.1 : 1,
                      }}
                      transition={{ duration: 0.6 }}
                    >
                      <ImageWithFallback
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                    <div className="absolute inset-0 bg-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-24 text-center"
          >
            <motion.button
              onClick={() => onNavigate("portfolio")}
              className="px-8 py-4 bg-blue-600 text-white uppercase tracking-wider hover:bg-blue-700 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              View All Projects
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 border-t border-white/5">
        <div className="max-w-[1600px] mx-auto px-8 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-24"
          >
            <div className="w-16 h-1 bg-blue-600 mb-8" />
            <h2 className="text-5xl lg:text-7xl font-bold text-white tracking-tighter">
              CLIENT STORIES
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
                className="p-12 border border-white/5"
              >
                <p className="text-2xl text-white/80 mb-12 leading-relaxed">
                  "{testimonial.quote}"
                </p>
                <div>
                  <div className="text-white font-bold mb-1">
                    {testimonial.author}
                  </div>
                  <div className="text-white/40 text-sm uppercase tracking-wider">
                    {testimonial.role}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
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
              LET'S BUILD
              <br />
              SOMETHING GREAT
            </h2>
            <p className="text-xl lg:text-2xl text-white/60 mb-16 max-w-3xl mx-auto leading-relaxed">
              Ready to transform your vision into reality? Let's
              discuss your next project.
            </p>
            <motion.button
              onClick={() => onNavigate("contact")}
              className="px-12 py-5 bg-blue-600 text-white text-lg uppercase tracking-wider hover:bg-blue-700 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              Get In Touch
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}