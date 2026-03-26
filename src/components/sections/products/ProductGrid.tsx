import { Product, categories } from '@/data/products';

type ProductGridProps = {
  products: Product[];
  onProductClick: (product: Product) => void;
};

export default function ProductGrid({ products, onProductClick }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="font-cormorant text-2xl text-maradi-green mb-4">
          More pieces arriving soon.
        </p>
        <p className="font-jost font-light text-maradi-warm-gray">
          Visit our Jayanagar showroom to explore the full collection.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {products.map((product) => {
        const categoryLabel =
          categories.find((c) => c.slug === product.category)?.label ?? product.category;

        return (
          <article
            key={product.id}
            className="group cursor-pointer"
            onClick={() => onProductClick(product)}
          >
            <div className="aspect-[3/4] overflow-hidden relative">
              <img
                src={product.images[0]}
                alt={product.name}
                className="object-cover w-full h-full group-hover:scale-[1.03] transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-maradi-blush/0 group-hover:bg-maradi-blush/30 transition-colors duration-500 flex items-end justify-center pb-6">
                <span className="opacity-0 group-hover:opacity-100 transition-opacity font-jost text-xs tracking-[0.2em] uppercase text-maradi-green">
                  View Details
                </span>
              </div>
            </div>
            <div className="mt-4">
              <p className="font-jost text-[11px] font-medium tracking-[0.3em] uppercase text-maradi-gold mb-1">
                {categoryLabel}
              </p>
              <h3 className="font-cormorant text-xl text-maradi-green">{product.name}</h3>
              <p className="font-jost text-xs text-maradi-warm-gray mt-1">
                Available at Showroom
              </p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
