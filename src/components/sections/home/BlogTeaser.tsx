import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const placeholderPosts = [
  {
    title: 'The Art of Kanjeevaram Weaving',
    category: 'Behind the Scenes',
    date: '20 March 2026',
    excerpt: 'A journey through the centuries-old tradition of Kanjeevaram silk weaving.',
  },
  {
    title: 'How to Care for Your Silk Saree',
    category: 'Care Guides',
    date: '15 March 2026',
    excerpt: 'Simple steps to preserve the lustre and drape of your silk for generations.',
  },
  {
    title: 'Spring 2026: Colours of the Season',
    category: 'Textile Trends',
    date: '10 March 2026',
    excerpt: 'This season brings a return to natural dyes and earthy tones in silk.',
  },
];

export default function BlogTeaser() {
  return (
    <section className="section-padding bg-maradi-cream">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="font-jost text-[11px] font-medium tracking-[0.3em] uppercase text-maradi-gold mb-4">
            From the Journal
          </p>
          <h2 className="font-cormorant text-3xl md:text-4xl text-maradi-green">
            Stories, Guides and Inspiration
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {placeholderPosts.map((post, i) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="aspect-[16/10] bg-maradi-cream-dark mb-4" />
              <p className="font-jost text-[11px] font-medium tracking-[0.2em] uppercase text-maradi-gold mb-2">
                {post.date} &middot; {post.category}
              </p>
              <h3 className="font-cormorant text-xl text-maradi-green mb-2">{post.title}</h3>
              <p className="font-jost font-light text-sm text-maradi-warm-gray line-clamp-2">
                {post.excerpt}
              </p>
            </motion.article>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/blog"
            className="text-maradi-green hover:text-maradi-gold transition-colors font-jost text-sm inline-flex items-center gap-2"
          >
            Read All Articles
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
