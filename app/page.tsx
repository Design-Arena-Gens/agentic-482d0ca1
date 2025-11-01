import Hero from '@/components/Hero';
import ProductGrid from '@/components/ProductGrid';
import ExperienceSection from '@/components/ExperienceSection';
import JournalSection from '@/components/JournalSection';
import Newsletter from '@/components/Newsletter';
import { getProducts } from '@/lib/products';

export default function HomePage() {
  const products = getProducts();

  return (
    <>
      <Hero />
      <ProductGrid products={products} />
      <ExperienceSection />
      <JournalSection />
      <Newsletter />
    </>
  );
}
