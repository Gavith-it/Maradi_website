import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function ContactStrip() {
  return (
    <section className="bg-maradi-ivory py-20 px-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="font-cormorant text-3xl text-maradi-green mb-6">
          Step into our world
        </h2>
        <p className="font-jost font-light text-maradi-warm-gray mb-2">
          First Floor, 189, 5th Main Rd, near Metro Station Jayanagar, 4th Block, Jayanagar, Bengaluru — 560011
        </p>
        <p className="font-jost font-light text-maradi-warm-gray mb-8">
          +91 78924 64074 &middot; hello@maradi.in
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <a
            href="https://maps.google.com/?q=Maradi+by+Mahalakshmi+Hall,+First+Floor,+189,+5th+Main+Rd,+near+Metro+Station+Jayanagar,+4th+Block,+Jayanagar,+Bengaluru,+Karnataka+560011"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            Get Directions
          </a>
          <Link to="/contact" className="btn-primary">
            Send an Enquiry
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
