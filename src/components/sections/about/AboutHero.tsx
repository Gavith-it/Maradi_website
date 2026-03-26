import { motion } from 'framer-motion';
import craftsmanshipImg from '@/assets/images/craftsmanship.jpg';

export default function AboutHero() {
  return (
    <section className="min-h-[70vh] relative overflow-hidden">
      <img
        src={craftsmanshipImg}
        alt="Maradi craftsmanship — the art of handwoven silk"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

      <motion.div
        className="absolute bottom-16 left-8 md:left-16"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <span className="font-jost text-[11px] font-medium tracking-[0.3em] uppercase text-maradi-gold">
          Our Story
        </span>
        <h1 className="font-cormorant font-light text-4xl md:text-6xl text-white mt-3">
          Heritage, Craft &amp; Purpose
        </h1>
      </motion.div>
    </section>
  );
}
