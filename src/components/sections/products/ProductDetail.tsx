import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { Product, categories } from '@/data/products';

type ProductDetailProps = {
  product: Product | null;
  onClose: () => void;
};

export default function ProductDetail({ product, onClose }: ProductDetailProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Reset image index when product changes
  useEffect(() => {
    setActiveImageIndex(0);
  }, [product]);

  // Body scroll lock
  useEffect(() => {
    if (product) {
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [product]);

  // Escape key handler
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    },
    [onClose],
  );

  useEffect(() => {
    if (product) {
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, handleKeyDown]);

  const categoryLabel = product
    ? categories.find((c) => c.slug === product.category)?.label ?? product.category
    : '';

  return (
    <AnimatePresence>
      {product && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/60 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            className="fixed inset-4 md:inset-12 bg-maradi-ivory z-50 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            {/* Close button */}
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute top-4 right-4 text-maradi-warm-gray hover:text-maradi-charcoal z-10 cursor-pointer"
            >
              <X size={24} />
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-2 h-full">
              {/* Left — Images */}
              <div className="p-6 md:p-8">
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src={product.images[activeImageIndex]}
                    alt={product.name}
                    className="aspect-[3/4] object-cover w-full"
                  />
                </div>
                {product.images.length > 1 && (
                  <div className="flex gap-3 mt-4">
                    {product.images.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveImageIndex(idx)}
                        className={`w-16 h-16 overflow-hidden cursor-pointer border-2 ${
                          idx === activeImageIndex
                            ? 'border-maradi-gold'
                            : 'border-transparent'
                        }`}
                      >
                        <img
                          src={img}
                          alt={`${product.name} thumbnail ${idx + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Right — Details */}
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <span className="font-jost text-[11px] font-medium tracking-[0.3em] uppercase text-maradi-gold mb-3 block">
                  {categoryLabel}
                </span>
                <h2 className="font-cormorant text-3xl text-maradi-green mb-4">
                  {product.name}
                </h2>
                <p className="font-jost font-light text-maradi-charcoal leading-relaxed mb-8">
                  {product.description}
                </p>
                <div>
                  <Link
                    to="/contact?type=showroom-visit"
                    className="btn-outline w-full text-center block mb-3"
                    onClick={onClose}
                  >
                    Visit Showroom
                  </Link>
                  <Link
                    to={`/contact?type=product-enquiry&product=${encodeURIComponent(product.name)}`}
                    className="btn-primary w-full text-center block"
                    onClick={onClose}
                  >
                    Send Enquiry
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
