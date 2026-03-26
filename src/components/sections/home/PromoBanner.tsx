import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import promoBanner from '@/assets/images/promo-banner.jpg';

export default function PromoBanner() {
  return (
    <section
      className="relative min-h-[60vh] flex items-center justify-center"
      style={{
        backgroundImage: `url(${promoBanner})`,
        backgroundAttachment: 'fixed',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-black/40" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
        className="relative z-10 text-center px-6"
      >
        <h2 className="font-cormorant text-3xl md:text-5xl text-white text-center max-w-3xl mb-8">
          The Bridal Edit — Now at Our Jayanagar Showroom
        </h2>
        <Link
          to="/contact"
          className="border border-maradi-cream/80 text-maradi-cream px-10 py-4 font-jost text-xs tracking-[0.3em] uppercase hover:bg-maradi-cream hover:text-maradi-green transition-colors inline-block"
        >
          Visit Us
        </Link>
      </motion.div>
    </section>
  );
}
