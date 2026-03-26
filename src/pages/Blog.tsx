import { useState, useEffect } from 'react';
import PageTransition from '@/components/layout/PageTransition';
import { Helmet } from 'react-helmet-async';
import { sanityClient, isSanityConfigured } from '@/lib/sanity';
import BlogHero from '@/components/sections/blog/BlogHero';
import BlogGrid from '@/components/sections/blog/BlogGrid';
import { placeholderPosts } from '@/data/blog-placeholder';

const POSTS_QUERY = `*[_type == "post"] | order(publishedAt desc) {
  title,
  "slug": slug.current,
  featuredImage,
  "category": category->title,
  publishedAt,
  excerpt,
  readingTime
}`;

export default function Blog() {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('all');

  useEffect(() => {
    if (!isSanityConfigured) {
      setPosts(placeholderPosts);
      setLoading(false);
      return;
    }

    sanityClient
      .fetch(POSTS_QUERY)
      .then((data) => {
        if (data && data.length > 0) {
          setPosts(data);
        } else {
          setPosts(placeholderPosts);
        }
      })
      .catch(() => setPosts(placeholderPosts))
      .finally(() => setLoading(false));
  }, []);

  const featured = posts[0] || null;
  const rest = posts.slice(1);
  const filtered =
    activeCategory === 'all'
      ? rest
      : rest.filter((p: any) => p.category === activeCategory);

  return (
    <PageTransition>
      <Helmet>
        <title>Journal — MARADI</title>
        <meta
          name="description"
          content="Stories of silk, craft, and tradition from the Maradi journal."
        />
        <meta property="og:title" content="Journal — MARADI" />
        <meta property="og:description" content="Stories of silk, craft, and tradition from the Maradi journal." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>
      <main id="main-content">
        <BlogHero post={featured} />
        <section className="max-w-[1200px] mx-auto px-6 py-16">
          <BlogGrid
            posts={filtered}
            loading={loading}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />
        </section>
      </main>
    </PageTransition>
  );
}
