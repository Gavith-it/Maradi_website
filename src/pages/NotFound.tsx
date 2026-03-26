import { Link } from 'react-router-dom';
import PageTransition from '@/components/layout/PageTransition';

export default function NotFound() {
  return (
    <PageTransition>
      <main id="main-content" className="min-h-screen flex flex-col items-center justify-center bg-maradi-green text-center px-6">
        <img src="/favicon-192x192.png" alt="Maradi" className="w-20 h-20 mb-8 invert" />
        <h1 className="font-cormorant text-4xl text-maradi-cream mb-4">Page Not Found</h1>
        <p className="font-jost font-light text-maradi-cream/60 mb-8">
          The page you're looking for doesn't exist.
        </p>
        <Link
          to="/"
          className="font-jost text-xs tracking-[0.3em] uppercase text-maradi-gold border border-maradi-gold px-8 py-3 hover:bg-maradi-gold hover:text-maradi-green transition-colors"
        >
          Return Home
        </Link>
      </main>
    </PageTransition>
  );
}
