import PageTransition from '@/components/layout/PageTransition';
import { Helmet } from 'react-helmet-async';
import AboutHero from '@/components/sections/about/AboutHero';
import BrandNarrative from '@/components/sections/about/BrandNarrative';
import BrandPillars from '@/components/sections/about/BrandPillars';
import PeoplePartners from '@/components/sections/about/PeoplePartners';
import Craftsmanship from '@/components/sections/about/Craftsmanship';

export default function About() {
  return (
    <PageTransition>
      <Helmet>
        <title>Our Story — MARADI</title>
        <meta
          name="description"
          content="Discover the heritage behind Maradi — a legacy of handwoven silk, artisan craftsmanship, and quiet luxury rooted in Indian tradition."
        />
        <meta property="og:title" content="Our Story — MARADI" />
        <meta property="og:description" content="Discover the heritage behind Maradi — a legacy of handwoven silk, artisan craftsmanship, and quiet luxury rooted in Indian tradition." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>
      <main id="main-content">
        <AboutHero />
        <BrandNarrative />
        <BrandPillars />
        <PeoplePartners />
        <Craftsmanship />
      </main>
    </PageTransition>
  );
}
