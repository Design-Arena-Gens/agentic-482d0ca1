'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { Product, ProductSizeOption } from '@/lib/types';
import { formatCurrency } from '@/lib/format';
import { useCart } from '@/lib/cart-context';
import { Check, Minus, Plus } from 'lucide-react';
import clsx from 'clsx';

type ProductDetailProps = {
  product: Product;
};

export default function ProductDetail({ product }: ProductDetailProps) {
  const { addItem, items } = useCart();
  const [selectedSize, setSelectedSize] = useState<ProductSizeOption>(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);

  const isInCart = items.some(
    (item) => item.productId === product.id && item.sizeLabel === selectedSize.label
  );

  const handleAddToCart = () => {
    addItem(product.id, selectedSize.label, quantity);
  };

  const changeQuantity = (direction: 'inc' | 'dec') => {
    setQuantity((prev) => {
      const next = direction === 'inc' ? prev + 1 : prev - 1;
      return Math.min(12, Math.max(1, next));
    });
  };

  return (
    <main className="bg-white pb-24 pt-16">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="flex flex-col gap-6">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[3rem] bg-brand-light">
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(min-width: 1024px) 640px, 100vw"
                className="object-cover"
              />
            </div>
            {product.moodImage && (
              <div className="relative aspect-[5/3] overflow-hidden rounded-3xl">
                <Image
                  src={product.moodImage}
                  alt={`${product.name} mood`}
                  fill
                  sizes="(min-width: 1024px) 640px, 100vw"
                  className="object-cover"
                />
              </div>
            )}
          </div>
          <div className="flex flex-col">
            <span className="pill self-start text-slate-600">Maison Lumière</span>
            <h1 className="mt-6 font-display text-5xl text-slate-900">{product.name}</h1>
            <p className="mt-4 text-sm uppercase tracking-[0.24em] text-slate-500">
              {product.tagline}
            </p>
            <p className="mt-6 text-sm leading-7 text-slate-600">{product.description}</p>
            <p className="mt-6 rounded-3xl bg-brand-light/70 p-6 text-sm leading-7 text-slate-600">
              {product.story}
            </p>
            <div className="mt-8">
              <h2 className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-600">
                Perfume profile
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-slate-200 p-4">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                    Top
                  </h3>
                  <ul className="mt-3 space-y-1 text-sm text-slate-700">
                    {product.notes.top.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-slate-200 p-4">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                    Heart
                  </h3>
                  <ul className="mt-3 space-y-1 text-sm text-slate-700">
                    {product.notes.heart.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-slate-200 p-4">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                    Base
                  </h3>
                  <ul className="mt-3 space-y-1 text-sm text-slate-700">
                    {product.notes.base.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            <div className="mt-10">
              <h2 className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-600">
                Select concentration
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {product.sizes.map((size) => (
                  <button
                    key={size.label}
                    onClick={() => setSelectedSize(size)}
                    className={clsx(
                      'flex flex-col rounded-2xl border px-4 py-4 text-left transition',
                      selectedSize.label === size.label
                        ? 'border-slate-900 bg-brand-light/80 shadow-card'
                        : 'border-slate-200 bg-white hover:border-slate-900/40'
                    )}
                  >
                    <span className="text-sm font-semibold text-slate-900">{size.label}</span>
                    <span className="mt-1 text-xs text-slate-500">{size.volumeMl} ml</span>
                    <span className="mt-3 text-sm font-semibold text-slate-900">
                      {formatCurrency(size.price)}
                    </span>
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="flex items-center rounded-full border border-slate-200">
                <button
                  onClick={() => changeQuantity('dec')}
                  className="h-12 w-12 rounded-l-full text-slate-700 transition hover:bg-brand-light"
                  aria-label="Decrease quantity"
                >
                  <Minus className="mx-auto h-4 w-4" strokeWidth={1.5} />
                </button>
                <span className="w-16 text-center text-sm font-semibold text-slate-900">
                  {quantity}
                </span>
                <button
                  onClick={() => changeQuantity('inc')}
                  className="h-12 w-12 rounded-r-full text-slate-700 transition hover:bg-brand-light"
                  aria-label="Increase quantity"
                >
                  <Plus className="mx-auto h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>
              <button onClick={handleAddToCart} className="btn-primary flex-1">
                {isInCart ? (
                  <span className="flex items-center justify-center gap-2">
                    <Check className="h-4 w-4" />
                    In cart
                  </span>
                ) : (
                  <>
                    Add to cart · {formatCurrency(selectedSize.price * quantity)}
                  </>
                )}
              </button>
            </div>
            <div className="mt-8 grid gap-6 border-t border-slate-200 pt-8 sm:grid-cols-2">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Delivery & Returns
                </h3>
                <p className="mt-3 text-sm text-slate-600">
                  Complimentary worldwide shipping on extrait orders. Returns accepted within 21
                  days on unopened items. Discovery vials ship same day.
                </p>
              </div>
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Notes from the Maison
                </h3>
                <p className="mt-3 text-sm text-slate-600">
                  Each bottle is hand numbered and finished with wax seal. Complimentary engraving
                  available upon request after checkout with our concierge.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
