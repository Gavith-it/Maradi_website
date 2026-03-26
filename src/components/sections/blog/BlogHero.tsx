import { Link } from 'react-router-dom';
import { urlFor } from '@/lib/sanity';

function getImageSrc(featuredImage: any, width: number): string | null {
  if (!featuredImage) return null;
  if (typeof featuredImage === 'string') return featuredImage;
  try {
    return urlFor(featuredImage).width(width).url();
  } catch {
    return null;
  }
}

interface BlogHeroProps {
  post: any | null;
}

export default function BlogHero({ post }: BlogHeroProps) {
  if (!post) {
    return (
      <div className="min-h-[50vh] bg-maradi-green flex items-center justify-center">
        <div className="text-center">
          <div className="font-jost text-[11px] font-medium tracking-[0.3em] uppercase text-maradi-gold mb-4">
            THE JOURNAL
          </div>
          <h1 className="font-cormorant font-light text-4xl md:text-6xl text-maradi-cream">
            Stories of Silk &amp; Craft
          </h1>
        </div>
      </div>
    );
  }

  const bgImage = getImageSrc(post.featuredImage, 1600);

  return (
    <div className="min-h-[60vh] relative overflow-hidden">
      {bgImage ? (
        <img
          src={bgImage}
          alt={post.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
      ) : (
        <div className="absolute inset-0 bg-maradi-green" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
      <div className="relative z-10 flex flex-col justify-end min-h-[60vh] max-w-[1200px] mx-auto px-6 pb-16">
        {post.category && (
          <div className="font-jost text-[11px] font-medium tracking-[0.3em] uppercase text-maradi-gold mb-4">
            {post.category}
          </div>
        )}
        <h1 className="font-cormorant font-light text-3xl md:text-5xl text-white mb-4">
          {post.title}
        </h1>
        <div className="font-jost text-sm text-white/70 mb-6">
          {new Date(post.publishedAt).toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          })}
          {post.readingTime && ` · ${post.readingTime} min read`}
        </div>
        <Link
          to={'/blog/' + post.slug}
          className="font-jost text-xs tracking-[0.2em] uppercase text-maradi-gold hover:text-white transition-colors w-fit"
        >
          Read Article
        </Link>
      </div>
    </div>
  );
}
