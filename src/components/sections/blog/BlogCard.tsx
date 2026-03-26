import { Link } from 'react-router-dom';
import { urlFor } from '@/lib/sanity';

interface BlogCardProps {
  post: {
    title: string;
    slug: string;
    featuredImage?: any;
    category?: string;
    publishedAt: string;
    excerpt?: string;
  };
}

function getImageSrc(featuredImage: any): string | null {
  if (!featuredImage) return null;
  if (typeof featuredImage === 'string') return featuredImage;
  try {
    return urlFor(featuredImage).width(600).url();
  } catch {
    return null;
  }
}

export default function BlogCard({ post }: BlogCardProps) {
  const imgSrc = getImageSrc(post.featuredImage);

  return (
    <Link to={'/blog/' + post.slug} className="group block">
      <div className="aspect-[16/10] overflow-hidden">
        {imgSrc ? (
          <img
            src={imgSrc}
            alt={post.title}
            className="group-hover:scale-[1.03] transition-transform duration-700 object-cover w-full h-full"
          />
        ) : (
          <div className="bg-maradi-cream-dark aspect-[16/10] w-full h-full" />
        )}
      </div>
      <div className="mt-4">
        <div className="font-jost text-[11px] font-medium tracking-[0.3em] uppercase text-maradi-gold">
          {new Date(post.publishedAt).toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          })}
          {post.category && ` · ${post.category}`}
        </div>
        <h3 className="font-cormorant text-xl text-maradi-green mt-2 group-hover:underline decoration-maradi-gold underline-offset-4">
          {post.title}
        </h3>
        {post.excerpt && (
          <p className="font-jost font-light text-sm text-maradi-warm-gray mt-2 line-clamp-2">
            {post.excerpt}
          </p>
        )}
      </div>
    </Link>
  );
}
