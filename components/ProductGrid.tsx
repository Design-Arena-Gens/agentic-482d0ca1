import ProductCard from './ProductCard';
import type { Product } from '@/lib/types';

type ProductGridProps = {
  products: Product[];
};

export default function ProductGrid({ products }: ProductGridProps) {
  return (
    <section id="collections" className="bg-brand-light py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="pill text-slate-700">Collection Signature</span>
            <h2 className="mt-4 font-display text-4xl text-slate-900">Fragrances artisanales</h2>
            <p className="mt-4 max-w-xl text-sm leading-6 text-slate-600">
              Crafted in limited quantities with ethically sourced naturals and modern aroma
              molecules, each extrait is hand-finished in our Parisian atelier.
            </p>
          </div>
        </div>
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
