import { Search, Pen, Code, TestTube, Rocket } from 'lucide-react';
import { motion } from 'motion/react';

interface ProcessProps {
  onNavigate: (page: string) => void;
}

const steps = [
  {
    number: '01',
    title: 'Discover',
    icon: Search,
    description: 'We begin by understanding your business goals, target audience, and project requirements through detailed discussions and research.',
    details: [
      'Stakeholder interviews',
      'Market research',
      'Competitor analysis',
      'Requirements gathering',
    ],
  },
  {
    number: '02',
    title: 'Design',
    icon: Pen,
    description: 'Our design team creates wireframes, prototypes, and high-fidelity designs that bring your vision to life with intuitive user experiences.',
    details: [
      'Wireframing',
      'UI/UX design',
      'Prototyping',
      'Design system creation',
    ],
  },
  {
    number: '03',
    title: 'Develop',
    icon: Code,
    description: 'We build your product using cutting-edge technologies and best practices, ensuring scalability, performance, and maintainability.',
    details: [
      'Frontend development',
      'Backend architecture',
      'API integration',
      'Code reviews',
    ],
  },
  {
    number: '04',
    title: 'Test',
    icon: TestTube,
    description: 'Rigorous testing ensures your product is bug-free, performs optimally, and delivers a flawless user experience across all platforms.',
    details: [
      'Quality assurance',
      'Performance testing',
      'Security audits',
      'User acceptance testing',
    ],
  },
  {
    number: '05',
    title: 'Launch',
    icon: Rocket,
    description: 'We deploy your product with precision, monitor its performance, and provide ongoing support to ensure continuous success.',
    details: [
      'Deployment',
      'Monitoring setup',
      'Training & documentation',
      'Ongoing support',
    ],
  },
];

export function Process({ onNavigate }: ProcessProps) {
  return (
    <div className="min-h-screen bg-black pt-20">
      {/* Hero Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-blue-600/10 blur-[120px]" />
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
              PROCESS
            </h1>
            <p className="text-xl lg:text-2xl text-white/60 max-w-3xl leading-relaxed">
              A proven methodology that ensures quality delivery from concept to launch. Our five-step process is designed for efficiency and excellence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="pb-32">
        <div className="max-w-[1600px] mx-auto px-8 lg:px-16">
          <div className="space-y-32">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="relative"
              >
                <div className="grid lg:grid-cols-12 gap-16 items-start">
                  {/* Number - Large */}
                  <div className="lg:col-span-3">
                    <div className="text-[12rem] lg:text-[16rem] font-bold text-white/5 leading-none">
                      {step.number}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="lg:col-span-9">
                    <div className="border-t border-white/10 pt-12">
                      <step.icon className="w-16 h-16 text-blue-600 mb-8" />
                      
                      <h2 className="text-5xl lg:text-7xl font-bold text-white tracking-tighter mb-8">
                        {step.title}
                      </h2>
                      
                      <p className="text-xl text-white/60 leading-relaxed mb-12 max-w-3xl">
                        {step.description}
                      </p>
                      
                      <div className="grid sm:grid-cols-2 gap-6">
                        {step.details.map((detail, idx) => (
                          <motion.div
                            key={idx}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: idx * 0.1 }}
                            className="flex items-center gap-4 text-white/40"
                          >
                            <div className="w-2 h-2 bg-blue-600" />
                            <span className="uppercase tracking-wider text-sm">{detail}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Our Process Works */}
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
              WHY IT WORKS
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-12">
            {[
              {
                title: 'Transparency',
                description: 'Clear communication and regular updates keep you informed at every stage of the project.',
              },
              {
                title: 'Flexibility',
                description: 'Our agile approach allows us to adapt quickly to changing requirements and feedback.',
              },
              {
                title: 'Quality Focus',
                description: 'Rigorous testing and code reviews ensure the highest standards of quality and performance.',
              },
            ].map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="border border-white/5 p-10"
                whileHover={{ y: -8 }}
              >
                <h3 className="text-3xl font-bold text-white mb-6">{benefit.title}</h3>
                <p className="text-lg text-white/60 leading-relaxed">{benefit.description}</p>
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
              READY TO<br />
              GET STARTED?
            </h2>
            <p className="text-xl lg:text-2xl text-white/60 mb-16 max-w-3xl mx-auto leading-relaxed">
              Let's discuss your project and how our process can bring your vision to life.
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
