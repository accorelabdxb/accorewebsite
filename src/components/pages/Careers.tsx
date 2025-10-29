import { Briefcase, MapPin, Clock, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface CareersProps {
  onNavigate: (page: string) => void;
}

const openPositions = [
  {
    title: 'Senior Frontend Developer',
    department: 'Engineering',
    location: 'Dubai, UAE',
    type: 'Full-time',
    description: 'We\'re looking for an experienced frontend developer to build beautiful, responsive web applications.',
  },
  {
    title: 'UI/UX Designer',
    department: 'Design',
    location: 'Remote',
    type: 'Full-time',
    description: 'Join our design team to create intuitive and delightful user experiences for digital products.',
  },
  {
    title: 'Product Manager',
    department: 'Product',
    location: 'India',
    type: 'Full-time',
    description: 'Lead product strategy and execution to deliver innovative solutions that drive business value.',
  },
  {
    title: 'Backend Engineer',
    department: 'Engineering',
    location: 'Dubai, UAE',
    type: 'Full-time',
    description: 'Build scalable backend systems and APIs that power our applications.',
  },
];

const benefits = [
  'Competitive salary packages',
  'Health insurance coverage',
  'Flexible work arrangements',
  'Remote work options',
  'Learning & development budget',
  'Modern tech stack',
  'Collaborative environment',
  'Career growth opportunities',
];

export function Careers({ onNavigate }: CareersProps) {
  return (
    <div className="min-h-screen bg-black pt-20">
      {/* Hero Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/3 right-1/3 w-96 h-96 bg-blue-600/10 blur-[120px]" />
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
              JOIN OUR<br />
              TEAM
            </h1>
            <p className="text-xl lg:text-2xl text-white/60 max-w-3xl leading-relaxed">
              Build your career with a team of passionate innovators. We're always looking for talented individuals who share our vision.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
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
              WHY JOIN US
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                className="border border-white/5 p-8 hover:border-blue-600/50 transition-all duration-500"
                whileHover={{ y: -8 }}
              >
                <div className="flex items-center gap-4">
                  <div className="w-2 h-2 bg-blue-600" />
                  <span className="text-white uppercase tracking-wider text-sm">{benefit}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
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
              OPEN POSITIONS
            </h2>
            <p className="text-xl text-white/60 max-w-3xl">
              Current opportunities to join the Accore Lab team
            </p>
          </motion.div>

          <div className="space-y-6">
            {openPositions.map((position, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group border border-white/5 hover:border-blue-600/50 transition-all duration-500"
                whileHover={{ x: 8 }}
              >
                <div className="p-10">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-4">
                        <span className="px-4 py-1 bg-blue-600/10 border border-blue-600/20 text-blue-600 text-xs uppercase tracking-wider">
                          {position.department}
                        </span>
                      </div>
                      
                      <h3 className="text-3xl font-bold text-white mb-4 tracking-tight">
                        {position.title}
                      </h3>
                      
                      <p className="text-white/60 text-lg mb-6 leading-relaxed">
                        {position.description}
                      </p>
                      
                      <div className="flex flex-wrap gap-6 text-sm text-white/40">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          <span className="uppercase tracking-wider">{position.location}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          <span className="uppercase tracking-wider">{position.type}</span>
                        </div>
                      </div>
                    </div>
                    
                    <motion.button
                      className="px-8 py-4 bg-blue-600 text-white uppercase tracking-wider hover:bg-blue-700 transition-colors flex items-center gap-3 self-start lg:self-center"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <span>Apply Now</span>
                      <ArrowRight className="w-5 h-5" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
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
              DON'T SEE<br />
              A FIT?
            </h2>
            <p className="text-xl lg:text-2xl text-white/60 mb-16 max-w-3xl mx-auto leading-relaxed">
              We're always interested in hearing from talented people. Send us your resume and let's talk.
            </p>
            <motion.button
              onClick={() => onNavigate('contact')}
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
