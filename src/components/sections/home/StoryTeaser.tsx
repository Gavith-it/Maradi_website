import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import craftsmanship from '@/assets/images/craftsmanship.jpg';

export default function StoryTeaser() {
  return (
    <section className="section-padding bg-maradi-cream">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <img
            src={craftsmanship}
            alt="The art of silk weaving at Maradi"
            className="aspect-[4/5] object-cover w-full"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <p className="font-jost text-[11px] font-medium tracking-[0.3em] uppercase text-maradi-gold mb-4">
            Our Story
          </p>
          <h2 className="font-cormorant text-3xl text-maradi-green mb-4">
            A Legacy Woven in Silk
          </h2>
          <p className="font-jost font-light text-maradi-warm-gray leading-relaxed mb-6">
            For decades, Maradi has brought the finest handwoven silks from the looms of
            Kanchipuram to the heart of Bangalore. Every thread carries a story of artistry,
            patience, and an unwavering commitment to quality that has earned the trust of
            generations.
          </p>
          <Link
            to="/about"
            className="text-maradi-green hover:text-maradi-gold transition-colors font-jost text-sm inline-flex items-center gap-2"
          >
            Read Our Story
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
