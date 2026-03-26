import PageTransition from '@/components/layout/PageTransition';

export default function Blog() {
  return (
    <PageTransition>
      <main id="main-content" className="min-h-screen bg-maradi-cream flex items-center justify-center">
        <h1 className="font-cormorant text-4xl text-maradi-green">Blog</h1>
      </main>
    </PageTransition>
  );
}
