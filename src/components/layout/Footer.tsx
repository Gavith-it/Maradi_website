import { Link } from 'react-router-dom';
import { Instagram, MessageCircle } from 'lucide-react';
import logo from '@/assets/logos/maradi-logo-white.png';

const navLinks = [
  { name: 'Home', to: '/' },
  { name: 'About', to: '/about' },
  { name: 'Products', to: '/products' },
  { name: 'Blog', to: '/blog' },
  { name: 'Contact', to: '/contact' },
];

export default function Footer() {
  return (
    <footer className="bg-maradi-green py-20 px-6">
      <div className="max-w-[1200px] mx-auto flex flex-col items-center text-center">
        {/* Logo */}
        <img src={logo} alt="Maradi" className="h-16 w-auto mb-6" />

        {/* Wordmark */}
        <p className="font-cormorant text-2xl tracking-[0.3em] text-maradi-cream mb-2">
          MARADI
        </p>

        {/* Tagline */}
        <p className="font-cormorant italic text-lg text-maradi-cream/50 mb-8">
          Woven in Tradition. Draped in Elegance.
        </p>

        {/* Gold divider */}
        <div className="w-16 h-px bg-maradi-gold mx-auto mb-8" />

        {/* Navigation */}
        <nav className="flex flex-wrap justify-center gap-6 mb-8" aria-label="Footer navigation">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.to}
              className="font-jost text-xs tracking-[0.3em] uppercase text-maradi-cream/60 hover:text-maradi-gold transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Become a Stockist CTA */}
        <Link
          to="/contact?type=wholesale-stockist"
          className="font-jost text-xs tracking-[0.3em] uppercase text-maradi-gold border border-maradi-gold/40 px-6 py-2 hover:bg-maradi-gold hover:text-maradi-green transition-colors mb-8"
        >
          Become a Stockist
        </Link>

        {/* Social icons */}
        <div className="flex gap-6 mb-8">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-maradi-cream/40 hover:text-maradi-gold transition-colors"
            aria-label="Visit our Instagram"
          >
            <Instagram size={20} />
          </a>
          <a
            href="https://wa.me/91XXXXXXXXXX"
            target="_blank"
            rel="noopener noreferrer"
            className="text-maradi-cream/40 hover:text-maradi-gold transition-colors"
            aria-label="Chat on WhatsApp"
          >
            <MessageCircle size={20} />
          </a>
        </div>

        {/* Copyright */}
        <p className="font-jost text-xs text-maradi-cream/30">
          &copy; {new Date().getFullYear()} Maradi. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
