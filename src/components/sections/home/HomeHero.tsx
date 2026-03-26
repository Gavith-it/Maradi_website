import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import heroPrimary from '@/assets/images/hero-primary.jpg';

export default function HomeHero() {
  return (
    <section className="min-h-screen relative overflow-hidden">
      <img
        src={heroPrimary}
        alt="Luxury silk textiles by Maradi"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-6"
      >
        <p className="font-jost text-[11px] font-medium tracking-[0.3em] uppercase text-maradi-gold mb-6">
          Luxury Silk Textiles
        </p>
        <h1
          className="font-cormorant font-light text-maradi-cream mb-10 max-w-4xl"
          style={{ fontSize: 'clamp(48px, 7vw, 80px)', lineHeight: 1.1 }}
        >
          Where Tradition Meets Elegance
        </h1>
        <Link
          to="/products"
          className="border border-maradi-cream/80 text-maradi-cream px-10 py-4 font-jost text-xs tracking-[0.3em] uppercase hover:bg-maradi-cream hover:text-maradi-green transition-colors"
        >
          Explore Collections
        </Link>
      </motion.div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ChevronDown className="w-6 h-6 text-maradi-cream/70" />
      </motion.div>
    </section>
  );
}
