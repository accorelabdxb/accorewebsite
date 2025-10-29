import { Code, Smartphone, Palette, TrendingUp, Database, Cloud, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface ServicesProps {
  onNavigate: (page: string) => void;
}

const mainServices = [
  {
    icon: Code,
    title: 'Web Development',
    description: 'Custom web applications built with cutting-edge technologies like React, Next.js, and Node.js. We create scalable, performant solutions that drive business growth.',
    features: ['React & Next.js', 'Progressive Web Apps', 'E-Commerce Solutions', 'API Development'],
  },
  {
    icon: Smartphone,
    title: 'Mobile Apps',
    description: 'Native and cross-platform mobile applications for iOS and Android. Beautiful interfaces combined with seamless performance.',
    features: ['iOS & Android', 'React Native', 'Flutter', 'App Store Optimization'],
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    description: 'User-centered design that creates intuitive and delightful experiences. From research to prototyping to final designs.',
    features: ['User Research', 'Wireframing', 'Prototyping', 'Design Systems'],
  },
  {
    icon: TrendingUp,
    title: 'Product Strategy',
    description: 'Strategic planning and execution to bring your product vision to life. From MVP to scale.',
    features: ['Product Roadmap', 'Market Analysis', 'MVP Development', 'Growth Strategy'],
  },
  {
    icon: Database,
    title: 'Backend Development',
    description: 'Robust backend systems that power your applications. Scalable architecture and secure APIs.',
    features: ['RESTful APIs', 'Database Design', 'Cloud Infrastructure', 'Microservices'],
  },
  {
    icon: Cloud,
    title: 'AI Automation',
    description: 'Leverage AI to automate processes and enhance your products. Machine learning integration and intelligent solutions.',
    features: ['AI Integration', 'Process Automation', 'Chatbots', 'Data Analytics'],
  },
];

export function Services({ onNavigate }: ServicesProps) {
  return (
    <div className="min-h-screen bg-black pt-20">
      {/* Hero Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-blue-600/10 blur-[120px]" />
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
              SERVICES
            </h1>
            <p className="text-xl lg:text-2xl text-white/60 max-w-3xl leading-relaxed">
              Comprehensive digital solutions designed to transform your business and deliver exceptional results.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="pb-32">
        <div className="max-w-[1600px] mx-auto px-8 lg:px-16">
          <div className="grid lg:grid-cols-2 gap-8">
            {mainServices.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group border border-white/5 hover:border-blue-600/50 transition-all duration-500"
                whileHover={{ y: -8 }}
              >
                <div className="p-12">
                  <service.icon className="w-16 h-16 text-blue-600 mb-8" />
                  
                  <h3 className="text-4xl font-bold text-white mb-6 tracking-tight">
                    {service.title}
                  </h3>
                  
                  <p className="text-lg text-white/60 leading-relaxed mb-8">
                    {service.description}
                  </p>
                  
                  <ul className="space-y-3 mb-10">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-3 text-white/40">
                        <div className="w-1.5 h-1.5 bg-blue-600" />
                        <span className="uppercase tracking-wider text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <div className="flex items-center gap-2 text-blue-600 group-hover:gap-4 transition-all">
                    <span className="uppercase tracking-wider text-sm">Learn More</span>
                    <ArrowRight className="w-5 h-5" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Overview */}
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
              HOW WE WORK
            </h2>
            <p className="text-xl text-white/60 max-w-3xl">
              Our streamlined process ensures quality delivery from concept to launch
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-5 gap-8">
            {['Discover', 'Design', 'Develop', 'Test', 'Launch'].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative"
              >
                <div className="text-8xl font-bold text-white/5 mb-4">
                  {(index + 1).toString().padStart(2, '0')}
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{step}</h3>
                <div className="w-12 h-0.5 bg-blue-600" />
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
              onClick={() => onNavigate('process')}
              className="px-8 py-4 border border-white/20 text-white uppercase tracking-wider hover:bg-white/5 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              View Full Process
            </motion.button>
          </motion.div>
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
              READY TO START<br />
              YOUR PROJECT?
            </h2>
            <p className="text-xl lg:text-2xl text-white/60 mb-16 max-w-3xl mx-auto leading-relaxed">
              Let's discuss how we can help bring your vision to life.
            </p>
            <motion.button
              onClick={() => onNavigate('contact')}
              className="px-12 py-5 bg-blue-600 text-white text-lg uppercase tracking-wider hover:bg-blue-700 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              Contact Us
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
