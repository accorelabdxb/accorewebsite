import { Linkedin, Instagram, Mail, MapPin } from 'lucide-react';
import { motion } from 'motion/react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const navItems = ['About', 'Services', 'Portfolio', 'Process', 'Careers', 'Blog', 'Contact'];

  return (
    <footer className="relative border-t border-white/5 bg-black">
      <div className="max-w-[1600px] mx-auto px-8 lg:px-16 py-24">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-24 mb-24">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-6 text-white uppercase tracking-tight">
              ACCORE LAB
            </h2>
            <p className="text-white/60 text-lg max-w-md mb-12 leading-relaxed">
              Building innovative digital products that move businesses forward with creativity and precision.
            </p>
            <div className="flex gap-4">
              <motion.a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:border-blue-500 transition-all duration-300"
                whileHover={{ scale: 1.1, y: -4 }}
                whileTap={{ scale: 0.95 }}
              >
                <Linkedin className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:border-blue-500 transition-all duration-300"
                whileHover={{ scale: 1.1, y: -4 }}
                whileTap={{ scale: 0.95 }}
              >
                <Instagram className="w-5 h-5" />
              </motion.a>
            </div>
          </motion.div>

          {/* Right Column */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-12 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="text-xs uppercase tracking-widest text-white/40 mb-8">Navigate</div>
              <ul className="space-y-4">
                {navItems.map((item, index) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.1 + index * 0.05 }}
                  >
                    <motion.button
                      onClick={() => onNavigate(item.toLowerCase())}
                      className="text-white/60 hover:text-white transition-colors text-base"
                      whileHover={{ x: 4 }}
                    >
                      {item}
                    </motion.button>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="text-xs uppercase tracking-widest text-white/40 mb-8">Contact</div>
              <ul className="space-y-6 text-white/60">
                <li className="flex items-start gap-4">
                  <Mail className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-xs uppercase tracking-wider text-white/40 mb-2">Email</div>
                    <a href="mailto:hello@accorelab.com" className="hover:text-white transition-colors">
                      hello@accorelab.com
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-xs uppercase tracking-wider text-white/40 mb-2">Locations</div>
                    <div>UAE & India</div>
                  </div>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-white/40 text-sm"
        >
          <p>© {new Date().getFullYear()} Accore Lab. All rights reserved.</p>
          <div className="flex gap-8">
            <button className="hover:text-white/60 transition-colors">Privacy Policy</button>
            <button className="hover:text-white/60 transition-colors">Terms of Service</button>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
