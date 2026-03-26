import { useState, useEffect } from 'react';
import { sanityClient } from '@/lib/sanity';
import BlogCard from './BlogCard';

interface RelatedArticlesProps {
  currentSlug: string;
  category: string;
}

const RELATED_QUERY = `*[_type == "post" && category->title == $category && slug.current != $currentSlug][0..2]{
  title,
  "slug": slug.current,
  featuredImage,
  "category": category->title,
  publishedAt,
  excerpt
}`;

export default function RelatedArticles({ currentSlug, category }: RelatedArticlesProps) {
  const [posts, setPosts] = useState<any[]>([]);

  useEffect(() => {
    if (!category) return;
    sanityClient
      .fetch(RELATED_QUERY, { category, currentSlug })
      .then((data) => setPosts(data || []))
      .catch(() => setPosts([]));
  }, [currentSlug, category]);

  if (posts.length === 0) return null;

  return (
    <section className="max-w-[1200px] mx-auto px-6 pb-20">
      <div className="border-t border-maradi-cream-dark pt-16">
        <h2 className="font-cormorant text-2xl text-maradi-green mb-8">Related Articles</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post: any) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
