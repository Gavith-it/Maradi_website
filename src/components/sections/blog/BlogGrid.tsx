import BlogCard from './BlogCard';
import BlogSkeleton from './BlogSkeleton';

const CATEGORIES = ['All', 'Textile Trends', 'Styling', 'Behind the Scenes', 'Care Guides'];

interface BlogGridProps {
  posts: any[];
  loading: boolean;
  activeCategory: string;
  onCategoryChange: (cat: string) => void;
}

export default function BlogGrid({ posts, loading, activeCategory, onCategoryChange }: BlogGridProps) {
  return (
    <div>
      <div className="font-jost text-[11px] font-medium tracking-[0.3em] uppercase text-maradi-gold mb-6">
        ALL ARTICLES
      </div>

      <div className="flex flex-wrap gap-4 mb-8">
        {CATEGORIES.map((cat) => {
          const value = cat === 'All' ? 'all' : cat;
          const isActive = activeCategory === value;
          return (
            <button
              key={cat}
              onClick={() => onCategoryChange(value)}
              className={`font-jost text-sm tracking-wide pb-1 transition-colors ${
                isActive
                  ? 'text-maradi-green border-b-2 border-maradi-gold'
                  : 'text-maradi-warm-gray hover:text-maradi-green'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {loading ? (
        <BlogSkeleton />
      ) : posts.length === 0 ? (
        <div className="text-center py-20">
          <p className="font-cormorant text-2xl text-maradi-green mb-2">Articles coming soon.</p>
          <p className="font-jost font-light text-sm text-maradi-warm-gray">
            Follow us on Instagram for the latest updates.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post: any) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
