import { motion } from 'framer-motion';

export default function BrandNarrative() {
  return (
    <section className="section-padding bg-maradi-cream">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-[1200px] mx-auto">
        <motion.blockquote
          className="font-cormorant italic text-2xl md:text-3xl text-maradi-green leading-relaxed"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          "To honour the timeless art of silk through meticulous craftsmanship,
          connecting the weaver's loom to the modern world — where every thread
          tells a story of tradition meeting elegance."
        </motion.blockquote>

        <motion.div
          className="font-jost font-light text-maradi-charcoal leading-[1.9] space-y-6"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.15 }}
        >
          <p>
            Maradi was born from a simple yet profound conviction: that the
            beauty of Indian silk deserves to be experienced in its purest form.
            What began as a family's deep admiration for the weaver's craft has
            grown into a brand that bridges heritage and contemporary sensibility
            — honouring every hand that touches the thread.
          </p>
          <p>
            At the heart of Maradi lies the art of silk weaving — a practice
            passed down through generations of artisans across India's finest
            weaving clusters. From Kanchipuram's lustrous temple silks to
            Varanasi's intricate brocades, each piece in our collection carries
            the rhythm of the loom and the patience of the weaver. We work
            directly with master weavers, ensuring that their craft is celebrated
            and fairly rewarded.
          </p>
          <p>
            Our partnership with Mahalakshmi Hall, one of India's most respected
            names in silk retail, allows us to bring Maradi's curated collections
            to discerning customers across the country. Through this
            collaboration, we ensure that the quality and authenticity of every
            drape reaches homes from Bangalore to Kolkata — and everywhere in
            between.
          </p>
          <p>
            The Maradi showroom in Jayanagar, Bangalore, is more than a retail
            space — it is an invitation to slow down and experience silk the way
            it was meant to be. Here, our team guides you through fabrics,
            textures and stories, helping you find a piece that speaks to your
            own sense of elegance. Whether you're choosing a saree for a
            wedding, a gift for someone special, or simply indulging in something
            beautiful, the experience is always personal.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
