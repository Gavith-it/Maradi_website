import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import ProductGrid from "@/components/sections/ProductGrid";
import StorySection from "@/components/sections/StorySection";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import PromoBanner from "@/components/sections/PromoBanner";
import ContactSection from "@/components/sections/ContactSection";

const Index = () => {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <ProductGrid />
      <StorySection />
      <WhyChooseUs />
      <PromoBanner />
      <ContactSection />
      <Footer />
    </main>
  );
};

export default Index;