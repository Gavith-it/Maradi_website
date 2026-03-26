import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import storySareesImg from '@/assets/images/story-sarees.jpg';
import silkFabricsImg from '@/assets/images/silk-fabrics.jpg';
import craftsmanshipImg from '@/assets/images/craftsmanship.jpg';
import silkSareesImg from '@/assets/images/silk-sarees.jpg';

const steps = [
  {
    number: '01',
    title: 'Raw Fibre',
    description:
      'From the mulberry groves, the finest silk fibres are hand-selected.',
    image: storySareesImg,
    alt: 'Raw silk fibres — the beginning of the journey',
  },
  {
    number: '02',
    title: 'The Dyeing',
    description:
      'Natural dyes infuse each thread with colour that deepens over time.',
    image: silkFabricsImg,
    alt: 'Silk fabrics dyed with natural colours',
  },
  {
    number: '03',
    title: 'The Loom',
    description:
      'Patient hands guide the shuttle, weaving patterns perfected over centuries.',
    image: craftsmanshipImg,
    alt: 'A master weaver at the handloom',
  },
  {
    number: '04',
    title: 'The Finished Drape',
    description:
      'A saree that carries the rhythm of the loom and the patience of the weaver.',
    image: silkSareesImg,
    alt: 'A finished Maradi silk saree',
  },
];

export default function Craftsmanship() {
  return (
    <section className="section-padding bg-maradi-ivory">
      <div className="max-w-[1200px] mx-auto">
        <span className="font-jost text-[11px] font-medium tracking-[0.3em] uppercase text-maradi-gold mb-12 block">
          The Journey of Silk
        </span>

        {steps.map((step, i) => (
          <div
            key={step.number}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16"
          >
            <motion.img
              src={step.image}
              alt={step.alt}
              className={`aspect-[4/3] object-cover w-full ${
                i % 2 !== 0 ? 'lg:order-2' : ''
              }`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            />

            <motion.div
              className={i % 2 !== 0 ? 'lg:order-1' : ''}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
            >
              <span className="font-cormorant text-sm text-maradi-gold mb-2 block">
                {step.number}
              </span>
              <h3 className="font-cormorant italic text-xl text-maradi-green">
                {step.title}
              </h3>
              <p className="font-jost font-light text-maradi-charcoal leading-[1.9] mt-3">
                {step.description}
              </p>
            </motion.div>
          </div>
        ))}

        <div className="flex gap-4 justify-center mt-12 flex-wrap">
          <a
            href="https://maps.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Visit Our Showroom
          </a>
          <Link to="/contact?type=wholesale-stockist" className="btn-gold">
            Become a Stockist
          </Link>
        </div>
      </div>
    </section>
  );
}
