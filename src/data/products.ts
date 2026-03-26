import silkSarees from '@/assets/images/silk-sarees.jpg';
import silkFabrics from '@/assets/images/silk-fabrics.jpg';
import silkDhotis from '@/assets/images/silk-dhotis.jpg';
import silkAccessories from '@/assets/images/silk-accessories.jpg';
import storySarees from '@/assets/images/story-sarees.jpg';
import craftsmanship from '@/assets/images/craftsmanship.jpg';
import heroPrimary from '@/assets/images/hero-primary.jpg';
import heroSecondary from '@/assets/images/hero-secondary.jpg';
import whyChooseUs from '@/assets/images/why-choose-us.jpg';

export type Product = {
  id: string;
  name: string;
  category: 'silk-sarees' | 'fabrics' | 'dhotis' | 'accessories';
  description: string;
  images: string[];
  featured?: boolean;
};

export type Category = {
  slug: string;
  label: string;
};

export const categories: Category[] = [
  { slug: 'silk-sarees', label: 'Silk Sarees' },
  { slug: 'fabrics', label: 'Fabrics' },
  { slug: 'dhotis', label: 'Dhotis' },
  { slug: 'accessories', label: 'Accessories' },
];

export const products: Product[] = [
  // Silk Sarees
  {
    id: 'kanjeevaram-bridal',
    name: 'Kanjeevaram Bridal Silk',
    category: 'silk-sarees',
    description: 'Handwoven Kanjeevaram silk with traditional temple border and rich pallu. Pure mulberry silk with real zari work — a timeless choice for the most treasured occasions.',
    images: [silkSarees, storySarees],
    featured: true,
  },
  {
    id: 'banarasi-heritage',
    name: 'Banarasi Heritage Weave',
    category: 'silk-sarees',
    description: 'A Banarasi silk saree woven with intricate butta patterns passed down through generations. The interplay of gold zari against rich silk creates an heirloom piece.',
    images: [heroPrimary],
    featured: true,
  },
  {
    id: 'mysore-crepe',
    name: 'Mysore Crepe Silk',
    category: 'silk-sarees',
    description: 'Lightweight Mysore crepe silk with a signature kasuti embroidery border. Effortless drape for both everyday elegance and festive gatherings.',
    images: [heroSecondary],
  },

  // Fabrics
  {
    id: 'raw-mulberry-silk',
    name: 'Raw Mulberry Silk Fabric',
    category: 'fabrics',
    description: 'Unfinished mulberry silk by the metre — ideal for bespoke tailoring. The natural lustre and texture that only pure silk offers.',
    images: [silkFabrics],
    featured: true,
  },
  {
    id: 'tussar-silk-fabric',
    name: 'Tussar Silk Fabric',
    category: 'fabrics',
    description: 'Wild tussar silk with its characteristic golden sheen. A textured, organic fabric that drapes beautifully for both traditional and contemporary designs.',
    images: [craftsmanship],
  },

  // Dhotis
  {
    id: 'pure-silk-dhoti',
    name: 'Pure Silk Dhoti',
    category: 'dhotis',
    description: 'Handwoven pure silk dhoti with a fine gold border. Crafted for ceremonies, temple visits, and celebrations that honour tradition.',
    images: [silkDhotis],
    featured: true,
  },
  {
    id: 'cotton-silk-dhoti',
    name: 'Cotton-Silk Blend Dhoti',
    category: 'dhotis',
    description: 'A comfortable cotton-silk blend dhoti for daily wear. The softness of cotton meets the sheen of silk — understated refinement.',
    images: [whyChooseUs],
  },

  // Accessories
  {
    id: 'silk-stole',
    name: 'Handwoven Silk Stole',
    category: 'accessories',
    description: 'A delicately woven silk stole with traditional motifs. Perfect as an accent piece or a thoughtful gift that carries the warmth of handmade craft.',
    images: [silkAccessories],
    featured: true,
  },
  {
    id: 'zari-clutch',
    name: 'Zari Clutch Bag',
    category: 'accessories',
    description: 'A statement clutch crafted from repurposed zari silk. Each piece is unique — carrying the heritage of the saree it was born from.',
    images: [silkAccessories],
  },
];
