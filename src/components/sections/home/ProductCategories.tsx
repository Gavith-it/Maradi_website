import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import silkSarees from '@/assets/images/silk-sarees.jpg';
import silkFabrics from '@/assets/images/silk-fabrics.jpg';
import silkDhotis from '@/assets/images/silk-dhotis.jpg';
import silkAccessories from '@/assets/images/silk-accessories.jpg';

const categories = [
  { name: 'Silk Sarees', slug: 'silk-sarees', image: silkSarees },
  { name: 'Silk Fabrics', slug: 'silk-fabrics', image: silkFabrics },
  { name: 'Silk Dhotis', slug: 'silk-dhotis', image: silkDhotis },
  { name: 'Accessories', slug: 'accessories', image: silkAccessories },
];

export default function ProductCategories() {
  return (
    <section className="section-padding bg-maradi-cream">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="font-jost text-[11px] font-medium tracking-[0.3em] uppercase text-maradi-gold mb-4">
            Our Collections
          </p>
          <h2 className="font-cormorant text-3xl md:text-4xl text-maradi-green">
            Crafted for Every Occasion
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Link
                to={`/products?category=${cat.slug}`}
                className="group relative overflow-hidden aspect-[3/4] block"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="font-cormorant text-2xl text-white mb-1">{cat.name}</h3>
                  <span className="font-jost text-xs tracking-[0.2em] uppercase text-maradi-gold">
                    View Collection
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
