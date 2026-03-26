export default function BlogSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="animate-pulse">
          <div className="aspect-[16/10] bg-maradi-cream-dark/50 mb-4" />
          <div className="h-4 bg-maradi-cream-dark/50 w-3/4 mb-2" />
          <div className="h-3 bg-maradi-cream-dark/50 w-full mb-1" />
          <div className="h-3 bg-maradi-cream-dark/50 w-full mb-1" />
        </div>
      ))}
    </div>
  );
}
