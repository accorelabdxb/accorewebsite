import { Target, Users, Lightbulb, Award } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { motion } from 'motion/react';

interface AboutProps {
  onNavigate: (page: string) => void;
}

const values = [
  {
    icon: Target,
    title: 'Excellence',
    description: 'We strive for excellence in every project, delivering quality that exceeds expectations.',
  },
  {
    icon: Users,
    title: 'Collaboration',
    description: 'We believe in the power of teamwork and close collaboration with our clients.',
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'We embrace new technologies and creative solutions to solve complex challenges.',
  },
  {
    icon: Award,
    title: 'Integrity',
    description: 'We build trust through transparency, honesty, and ethical business practices.',
  },
];

const team = [
  {
    name: 'Alex Kumar',
    role: 'CEO & Founder',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop',
  },
  {
    name: 'Sarah Chen',
    role: 'Head of Design',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&h=600&fit=crop',
  },
  {
    name: 'Michael Rodriguez',
    role: 'Tech Lead',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&h=600&fit=crop',
  },
  {
    name: 'Emily Zhang',
    role: 'Product Manager',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600&h=600&fit=crop',
  },
];

export function About({ onNavigate }: AboutProps) {
  return (
    <div className="min-h-screen bg-black pt-20">
      {/* Hero Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-blue-600/10 blur-[120px]" />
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
              ABOUT<br />
              ACCORE LAB
            </h1>
            <p className="text-xl lg:text-2xl text-white/60 max-w-3xl leading-relaxed">
              We are a team of passionate innovators dedicated to creating exceptional digital experiences that drive business success.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-32 border-t border-white/5">
        <div className="max-w-[1600px] mx-auto px-8 lg:px-16">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="w-16 h-1 bg-blue-600 mb-8" />
              <h2 className="text-5xl lg:text-6xl font-bold text-white tracking-tighter mb-8">
                OUR MISSION
              </h2>
              <p className="text-xl text-white/60 leading-relaxed mb-8">
                To empower businesses with innovative digital solutions that transform ideas into successful products. We combine cutting-edge technology with creative excellence to deliver exceptional results.
              </p>
              <p className="text-xl text-white/60 leading-relaxed">
                Since our founding, we've been committed to pushing boundaries and setting new standards in digital innovation. Our team operates from UAE and India, serving clients globally.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative aspect-square"
            >
              <div className="absolute inset-0 border border-white/10" />
              <div className="absolute inset-8 bg-blue-600/5" />
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&h=1200&fit=crop"
                alt="Team collaboration"
                className="absolute inset-16 w-auto h-auto object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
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
              OUR VALUES
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="border border-white/5 p-10"
                whileHover={{ y: -8 }}
              >
                <value.icon className="w-12 h-12 text-blue-600 mb-8" />
                <h3 className="text-2xl font-bold text-white mb-4">{value.title}</h3>
                <p className="text-white/60 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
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
              OUR TEAM
            </h2>
            <p className="text-xl text-white/60 max-w-3xl">
              Meet the talented individuals behind our success
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
                whileHover={{ y: -8 }}
              >
                <div className="relative aspect-square mb-6 overflow-hidden">
                  <ImageWithFallback
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-blue-600/0 group-hover:bg-blue-600/20 transition-all duration-500" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{member.name}</h3>
                <p className="text-white/40 uppercase tracking-wider text-sm">{member.role}</p>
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
              JOIN US ON<br />
              THIS JOURNEY
            </h2>
            <p className="text-xl lg:text-2xl text-white/60 mb-16 max-w-3xl mx-auto leading-relaxed">
              We're always looking for talented individuals to join our team.
            </p>
            <motion.button
              onClick={() => onNavigate('careers')}
              className="px-12 py-5 bg-blue-600 text-white text-lg uppercase tracking-wider hover:bg-blue-700 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              View Careers
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
