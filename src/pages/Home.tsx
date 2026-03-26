import PageTransition from '@/components/layout/PageTransition';
import { Helmet } from 'react-helmet-async';
import HomeHero from '@/components/sections/home/HomeHero';
import BrandStrip from '@/components/sections/home/BrandStrip';
import ProductCategories from '@/components/sections/home/ProductCategories';
import StoryTeaser from '@/components/sections/home/StoryTeaser';
import PromoBanner from '@/components/sections/home/PromoBanner';
import BlogTeaser from '@/components/sections/home/BlogTeaser';
import ContactStrip from '@/components/sections/home/ContactStrip';

export default function Home() {
  return (
    <PageTransition>
      <Helmet>
        <title>MARADI — Luxury Silk Textiles</title>
        <meta name="description" content="Discover handwoven silk sarees, fabrics, and accessories from Maradi. Visit our Jayanagar showroom or explore our collections online." />
        <meta property="og:title" content="MARADI — Luxury Silk Textiles" />
        <meta property="og:description" content="Discover handwoven silk sarees, fabrics, and accessories from Maradi. Visit our Jayanagar showroom or explore our collections online." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>
      <main id="main-content">
        <HomeHero />
        <BrandStrip />
        <ProductCategories />
        <StoryTeaser />
        <PromoBanner />
        <BlogTeaser />
        <ContactStrip />
      </main>
    </PageTransition>
  );
}
