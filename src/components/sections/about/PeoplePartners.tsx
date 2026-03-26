import { motion } from 'framer-motion';
import whyChooseUsImg from '@/assets/images/why-choose-us.jpg';

export default function PeoplePartners() {
  return (
    <section className="section-padding bg-maradi-cream">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-[1200px] mx-auto">
        <motion.img
          src={whyChooseUsImg}
          alt="The people behind Maradi"
          className="aspect-[4/5] object-cover w-full"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        />

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.15 }}
        >
          <h2 className="font-cormorant text-3xl text-maradi-green mb-6">
            The People Behind Maradi
          </h2>
          <div className="font-jost font-light text-maradi-charcoal leading-[1.9] space-y-6">
            <p>
              Step into the Maradi showroom in Jayanagar and you'll find more
              than a collection of silks — you'll find a team that genuinely
              cares about helping you discover something meaningful. Our staff
              are trained not just in fabrics, but in the stories behind them:
              the region, the weaving technique, the family of artisans. Every
              visit is a conversation, never a transaction.
            </p>
            <p>
              Our long-standing partnership with Mahalakshmi Hall has been
              instrumental in bringing Maradi's vision to a wider audience.
              Together, we operate across wholesale and retail, ensuring that
              every silk enthusiast — whether a first-time buyer or a seasoned
              connoisseur — has access to authentic, handcrafted pieces. This
              collaboration is built on shared values: integrity, quality, and a
              deep respect for the weaver's art.
            </p>
            <p>
              Behind every drape at Maradi is a network of relationships —
              weavers, dyers, quality artisans, and a dedicated retail team —
              all connected by a belief that beautiful things should be made
              with care and offered with warmth.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
