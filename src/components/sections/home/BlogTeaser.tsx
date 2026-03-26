import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { placeholderPosts } from '@/data/blog-placeholder';

export default function BlogTeaser() {
  const posts = placeholderPosts.slice(0, 3);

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
            From the Journal
          </p>
          <h2 className="font-cormorant text-3xl md:text-4xl text-maradi-green">
            Stories, Guides and Inspiration
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post, i) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Link to={'/blog/' + post.slug} className="group block">
                <div className="aspect-[16/10] overflow-hidden mb-4">
                  {post.featuredImage ? (
                    <img
                      src={post.featuredImage}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                    />
                  ) : (
                    <div className="bg-maradi-cream-dark w-full h-full" />
                  )}
                </div>
                <p className="font-jost text-[11px] font-medium tracking-[0.2em] uppercase text-maradi-gold mb-2">
                  {new Date(post.publishedAt).toLocaleDateString('en-GB', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}{' '}
                  &middot; {post.category}
                </p>
                <h3 className="font-cormorant text-xl text-maradi-green mb-2 group-hover:underline decoration-maradi-gold underline-offset-4">
                  {post.title}
                </h3>
                <p className="font-jost font-light text-sm text-maradi-warm-gray line-clamp-2">
                  {post.excerpt}
                </p>
              </Link>
            </motion.article>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/blog"
            className="text-maradi-green hover:text-maradi-gold transition-colors font-jost text-sm inline-flex items-center gap-2"
          >
            Read All Articles
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
