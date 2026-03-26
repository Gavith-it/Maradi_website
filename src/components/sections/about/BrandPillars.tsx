import { motion } from 'framer-motion';

const pillars = [
  {
    name: 'Heritage',
    description:
      'Rooted in Indian silk-weaving traditions that span generations. Our craft is our identity.',
  },
  {
    name: 'Artistry',
    description:
      'The human hand is at the heart of what we create. We celebrate the beauty of handcrafted luxury.',
  },
  {
    name: 'Elegance',
    description:
      'Understated refinement over ostentation. MARADI whispers rather than shouts, letting the silk speak.',
  },
  {
    name: 'Sustainability',
    description:
      "We work with natural fibres, traditional dyes, and production methods that respect the craft's origins.",
  },
];

export default function BrandPillars() {
  return (
    <section className="bg-maradi-green py-20 md:py-28 px-6">
      <div className="max-w-[1200px] mx-auto">
        <span className="font-jost text-[11px] font-medium tracking-[0.3em] uppercase text-maradi-gold mb-12 block">
          What We Stand For
        </span>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.name}
              className="bg-maradi-cream p-10 relative"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: i * 0.1 }}
            >
              <div className="absolute top-0 left-0 w-10 h-0.5 bg-maradi-gold" />
              <h3 className="font-cormorant font-semibold text-xl text-maradi-green mb-3">
                {pillar.name}
              </h3>
              <p className="font-jost font-light text-sm text-maradi-warm-gray leading-relaxed">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
