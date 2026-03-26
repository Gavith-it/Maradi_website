import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import PageTransition from '@/components/layout/PageTransition';
import { Helmet } from 'react-helmet-async';
import { sanityClient, urlFor } from '@/lib/sanity';
import { toast } from 'sonner';
import BlogPostContent from '@/components/sections/blog/BlogPostContent';
import RelatedArticles from '@/components/sections/blog/RelatedArticles';
import { ArrowLeft } from 'lucide-react';

const POST_QUERY = `*[_type == "post" && slug.current == $slug][0]{
  title, "slug": slug.current, featuredImage,
  "category": category->title, publishedAt, body, readingTime, excerpt
}`;

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    sanityClient
      .fetch(POST_QUERY, { slug })
      .then(setPost)
      .catch(() => setPost(null))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <div className="min-h-screen bg-maradi-cream" />;

  if (!post) {
    return (
      <PageTransition>
        <main
          id="main-content"
          className="min-h-screen bg-maradi-cream flex flex-col items-center justify-center px-6"
        >
          <h1 className="font-cormorant text-3xl text-maradi-green mb-4">Post Not Found</h1>
          <Link to="/blog" className="font-jost text-sm text-maradi-gold hover:underline">
            Back to Journal
          </Link>
        </main>
      </PageTransition>
    );
  }

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';

  return (
    <PageTransition>
      <Helmet>
        <title>{post.title} — MARADI Journal</title>
        <meta name="description" content={post.excerpt || ''} />
        <meta property="og:title" content={`${post.title} — MARADI Journal`} />
        <meta property="og:description" content={post.excerpt || ''} />
        <meta property="og:type" content="article" />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": post.title,
            "datePublished": post.publishedAt,
            "author": { "@type": "Organization", "name": "Maradi" },
            "publisher": { "@type": "Organization", "name": "Maradi" },
            "description": post.excerpt || '',
          })}
        </script>
      </Helmet>
      <main id="main-content" className="bg-maradi-cream">
        <article className="max-w-[720px] mx-auto px-6 pt-32 pb-20">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 font-jost text-xs tracking-[0.2em] uppercase text-maradi-warm-gray hover:text-maradi-green mb-8"
          >
            <ArrowLeft size={14} /> Back to Journal
          </Link>
          <div className="font-jost text-[11px] font-medium tracking-[0.3em] uppercase text-maradi-gold mb-4">
            {post.category}
          </div>
          <h1 className="font-cormorant text-4xl md:text-5xl text-maradi-green mb-6">
            {post.title}
          </h1>
          <div className="font-jost text-sm text-maradi-warm-gray mb-12">
            {new Date(post.publishedAt).toLocaleDateString('en-GB', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}
            {post.readingTime && ` · ${post.readingTime} min read`}
          </div>
          {post.featuredImage && (
            <img
              src={urlFor(post.featuredImage).width(1200).url()}
              alt={post.title}
              className="w-full mb-12"
            />
          )}
          <BlogPostContent body={post.body} />

          {/* Share links */}
          <div className="flex gap-4 mt-12 pt-8 border-t border-maradi-cream-dark">
            <a
              href={
                'https://wa.me/?text=' + encodeURIComponent(post.title + ' — ' + shareUrl)
              }
              target="_blank"
              rel="noopener noreferrer"
              className="font-jost text-xs tracking-[0.2em] uppercase text-maradi-warm-gray hover:text-maradi-green transition-colors"
            >
              Share on WhatsApp
            </a>
            <button
              onClick={() => {
                navigator.clipboard.writeText(shareUrl);
                toast.success('Link copied!');
              }}
              className="font-jost text-xs tracking-[0.2em] uppercase text-maradi-warm-gray hover:text-maradi-green transition-colors"
            >
              Copy Link
            </button>
          </div>
        </article>
        <RelatedArticles currentSlug={post.slug} category={post.category} />
      </main>
    </PageTransition>
  );
}
