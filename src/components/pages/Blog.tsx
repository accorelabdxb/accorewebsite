import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Calendar, Clock, ArrowRight, User } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

interface BlogProps {
  onNavigate: (page: string) => void;
}

const categories = ['All', 'Design', 'Development', 'Strategy', 'Technology'];

const blogPosts = [
  {
    title: 'The Future of Web Development in 2025',
    excerpt: 'Exploring emerging trends and technologies shaping the future of web development.',
    category: 'Development',
    author: 'Alex Kumar',
    date: 'Oct 15, 2025',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1200&h=800&fit=crop',
  },
  {
    title: 'Designing for Accessibility',
    excerpt: 'Best practices for creating inclusive digital experiences that work for everyone.',
    category: 'Design',
    author: 'Sarah Chen',
    date: 'Oct 12, 2025',
    readTime: '7 min read',
    image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=1200&h=800&fit=crop',
  },
  {
    title: 'Product Strategy Fundamentals',
    excerpt: 'A comprehensive guide to building successful product strategies from the ground up.',
    category: 'Strategy',
    author: 'Emily Zhang',
    date: 'Oct 10, 2025',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=800&fit=crop',
  },
  {
    title: 'AI Integration in Modern Apps',
    excerpt: 'How artificial intelligence is transforming user experiences and business operations.',
    category: 'Technology',
    author: 'Michael Rodriguez',
    date: 'Oct 8, 2025',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&h=800&fit=crop',
  },
  {
    title: 'Minimalist Design Principles',
    excerpt: 'Exploring the power of simplicity in creating elegant and effective user interfaces.',
    category: 'Design',
    author: 'Sarah Chen',
    date: 'Oct 5, 2025',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1618761714954-0b8cd0026356?w=1200&h=800&fit=crop',
  },
  {
    title: 'Building Scalable Systems',
    excerpt: 'Architectural patterns and practices for creating applications that grow with your business.',
    category: 'Development',
    author: 'Michael Rodriguez',
    date: 'Oct 1, 2025',
    readTime: '9 min read',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&h=800&fit=crop',
  },
];

export function Blog({ onNavigate }: BlogProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredPosts = selectedCategory === 'All' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory);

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
              INSIGHTS &<br />
              IDEAS
            </h1>
            <p className="text-xl lg:text-2xl text-white/60 max-w-3xl leading-relaxed">
              Thoughts, tutorials, and insights on design, development, and digital innovation from the Accore Lab team.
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

      {/* Blog Grid */}
      <section className="pb-32">
        <div className="max-w-[1600px] mx-auto px-8 lg:px-16">
          <div className="grid lg:grid-cols-2 gap-12">
            {filteredPosts.map((post, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group cursor-pointer"
                whileHover={{ y: -8 }}
              >
                <div className="border border-white/5 hover:border-blue-600/50 transition-all duration-500">
                  <div className="relative aspect-video overflow-hidden">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.6 }}
                    >
                      <ImageWithFallback
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                    <div className="absolute inset-0 bg-blue-600/0 group-hover:bg-blue-600/20 transition-all duration-500" />
                  </div>

                  <div className="p-10">
                    <div className="flex items-center gap-4 mb-6">
                      <span className="px-3 py-1 bg-blue-600/10 border border-blue-600/20 text-blue-600 text-xs uppercase tracking-wider">
                        {post.category}
                      </span>
                    </div>

                    <h2 className="text-3xl font-bold text-white mb-4 tracking-tight group-hover:text-blue-600 transition-colors">
                      {post.title}
                    </h2>

                    <p className="text-white/60 text-lg leading-relaxed mb-8">
                      {post.excerpt}
                    </p>

                    <div className="flex items-center justify-between pt-6 border-t border-white/10">
                      <div className="flex items-center gap-6 text-sm text-white/40">
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4" />
                          <span className="uppercase tracking-wider">{post.author}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          <span className="uppercase tracking-wider">{post.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          <span className="uppercase tracking-wider">{post.readTime}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 text-blue-600 group-hover:gap-4 transition-all">
                        <span className="uppercase tracking-wider text-sm">Read</span>
                        <ArrowRight className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-32 border-t border-white/5">
        <div className="max-w-[1600px] mx-auto px-8 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="w-16 h-1 bg-blue-600 mb-8 mx-auto" />
            <h2 className="text-5xl lg:text-7xl font-bold text-white tracking-tighter mb-8">
              STAY UPDATED
            </h2>
            <p className="text-xl text-white/60 mb-12 leading-relaxed">
              Subscribe to our newsletter for the latest insights, tutorials, and updates.
            </p>
            
            <form className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-6 py-4 bg-white/5 border border-white/10 text-white placeholder:text-white/40 focus:border-blue-600 focus:outline-none transition-colors"
              />
              <motion.button
                type="submit"
                className="px-8 py-4 bg-blue-600 text-white uppercase tracking-wider hover:bg-blue-700 transition-colors whitespace-nowrap"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                Subscribe
              </motion.button>
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
