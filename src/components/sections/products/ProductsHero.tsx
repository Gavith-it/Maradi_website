import { motion } from 'framer-motion';
import heroSecondary from '@/assets/images/hero-secondary.jpg';

export default function ProductsHero() {
  return (
    <section className="min-h-[60vh] relative overflow-hidden flex items-center justify-center">
      <img
        src={heroSecondary}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60" />
      <motion.div
        className="relative z-10 text-center px-6"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <span className="font-jost text-[11px] font-medium tracking-[0.3em] uppercase text-maradi-gold mb-4 block">
          Our Collections
        </span>
        <h1 className="font-cormorant font-light text-4xl md:text-6xl text-white">
          The Finest Silks, Curated for You
        </h1>
      </motion.div>
    </section>
  );
}
