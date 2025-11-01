'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo } from 'react';
import { motion } from 'framer-motion';
import type { Product } from '@/lib/types';
import { formatCurrency } from '@/lib/format';
import { useCart } from '@/lib/cart-context';
import { Check } from 'lucide-react';

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem, items } = useCart();

  const startingPrice = useMemo(() => {
    const min = product.sizes.reduce((prev, current) => Math.min(prev, current.price), Infinity);
    return min;
  }, [product.sizes]);

  const hasProductInCart = useMemo(
    () => items.some((item) => item.productId === product.id),
    [items, product.id]
  );

  const defaultSize = product.sizes[0]?.label;

  const handleQuickAdd = () => {
    if (!defaultSize) return;
    addItem(product.id, defaultSize, 1);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-2xl"
    >
      <div className="relative aspect-[3/4] overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 280px, 100vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        {product.isLimited && (
          <span className="absolute left-4 top-4 inline-flex rounded-full bg-white/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-900 shadow">
            Limited
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-1 flex-col">
          <h3 className="font-display text-2xl text-slate-900">
            <Link href={`/products/${product.slug}`} className="hover:text-brand-dark">
              {product.name}
            </Link>
          </h3>
          <p className="mt-2 text-sm text-slate-600">{product.tagline}</p>
          <div className="mt-4 flex flex-wrap gap-2 text-[11px] uppercase tracking-[0.2em] text-slate-500">
            {product.accords.slice(0, 3).map((accord) => (
              <span key={accord} className="rounded-full border border-slate-200 px-3 py-1">
                {accord}
              </span>
            ))}
          </div>
        </div>
        <div className="mt-6 border-t border-slate-200 pt-6">
          <div className="flex items-center justify-between text-sm text-slate-600">
            <span>From</span>
            <span className="font-semibold text-slate-900">{formatCurrency(startingPrice)}</span>
          </div>
          <div className="mt-4 flex items-center gap-2">
            <button onClick={handleQuickAdd} className="btn-primary flex-1">
              {hasProductInCart ? (
                <span className="flex items-center justify-center gap-2">
                  <Check className="h-4 w-4" strokeWidth={2} />
                  Added
                </span>
              ) : (
                'Quick add'
              )}
            </button>
            <Link
              href={`/products/${product.slug}`}
              className="btn-secondary flex-1 border-slate-900 text-slate-900"
            >
              Explore
            </Link>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
