import { Metadata } from 'next';
import { getProductBySlug, getProducts } from '@/lib/products';
import { notFound } from 'next/navigation';
import ProductDetail from '@/components/ProductDetail';

type ProductPageProps = {
  params: { slug: string };
};

export async function generateStaticParams() {
  return getProducts().map((product) => ({ slug: product.slug }));
}

export function generateMetadata({ params }: ProductPageProps): Metadata {
  const product = getProductBySlug(params.slug);
  if (!product) {
    return {
      title: 'Fragrance not found – Maison Lumière'
    };
  }

  return {
    title: product?.seo?.title ?? `${product.name} | Maison Lumière`,
    description:
      product?.seo?.description ??
      `Discover ${product.name}, a signature Maison Lumière parfum with ${product.accords
        .slice(0, 2)
        .join(' & ')} accents.`
  };
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = getProductBySlug(params.slug);
  if (!product) {
    notFound();
  }

  return <ProductDetail product={product} />;
}
