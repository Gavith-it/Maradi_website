import { categories } from '@/data/products';

type CategoryNavProps = {
  activeCategory: string;
  onCategoryChange: (slug: string) => void;
};

export default function CategoryNav({ activeCategory, onCategoryChange }: CategoryNavProps) {
  const allCategories = [{ slug: 'all', label: 'All' }, ...categories];

  return (
    <nav className="sticky top-[72px] z-30 bg-maradi-cream/95 backdrop-blur-sm py-4 border-b border-maradi-cream-dark">
      <div className="flex justify-center gap-6 flex-wrap px-6">
        {allCategories.map((cat) => (
          <button
            key={cat.slug}
            onClick={() => onCategoryChange(cat.slug)}
            className={`font-jost text-xs font-medium tracking-[0.2em] uppercase cursor-pointer transition-colors ${
              activeCategory === cat.slug
                ? 'text-maradi-green border-b-2 border-maradi-gold pb-1'
                : 'text-maradi-warm-gray hover:text-maradi-charcoal'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>
    </nav>
  );
}
