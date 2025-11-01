'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/lib/cart-context';
import { getProductById } from '@/lib/products';
import { formatCurrency } from '@/lib/format';
import { Minus, Plus, Trash2 } from 'lucide-react';

export default function CartPage() {
  const { items, updateQuantity, removeItem, subtotal, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <main className="flex min-h-[70vh] flex-col items-center justify-center bg-brand-light px-6 text-center">
        <span className="pill text-slate-700">Votre panier</span>
        <h1 className="mt-6 font-display text-4xl text-slate-900">Your cart is presently empty.</h1>
        <p className="mt-4 max-w-lg text-sm leading-6 text-slate-600">
          Begin your olfactory journey by exploring our signature collection, crafted in small
          batches and available for a limited time.
        </p>
        <Link href="/" className="btn-primary mt-10 bg-slate-900 text-brand-light">
          Explore fragrances
        </Link>
      </main>
    );
  }

  return (
    <main className="bg-white py-20">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div>
            <span className="pill text-slate-600">Votre panier</span>
            <h1 className="mt-5 font-display text-4xl text-slate-900">Fragrance selections</h1>
          </div>
          <button
            onClick={clearCart}
            className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 underline-offset-8 hover:text-slate-900 hover:underline"
          >
            Clear cart
          </button>
        </div>
        <div className="mt-12 grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-8">
            {items.map((item) => {
              const product = getProductById(item.productId);
              const size = product?.sizes.find((option) => option.label === item.sizeLabel);
              if (!product || !size) return null;
              return (
                <article
                  key={`${item.productId}-${item.sizeLabel}`}
                  className="flex flex-col rounded-3xl border border-slate-200 p-6 sm:flex-row sm:items-start sm:gap-6"
                >
                  <div className="relative h-40 w-full overflow-hidden rounded-2xl bg-brand-light sm:h-36 sm:w-36">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(min-width: 640px) 144px, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <Link
                          href={`/products/${product.slug}`}
                          className="font-display text-2xl text-slate-900 hover:text-brand-dark"
                        >
                          {product.name}
                        </Link>
                        <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                          {item.sizeLabel}
                        </p>
                      </div>
                      <span className="text-lg font-semibold text-slate-900">
                        {formatCurrency(size.price * item.quantity)}
                      </span>
                    </div>
                    <p className="mt-4 text-sm text-slate-600">{product.tagline}</p>
                    <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-center rounded-full border border-slate-200">
                        <button
                          onClick={() =>
                            updateQuantity(item.productId, item.sizeLabel, item.quantity - 1)
                          }
                          className="h-11 w-11 rounded-l-full text-slate-700 transition hover:bg-brand-light"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="mx-auto h-4 w-4" strokeWidth={1.5} />
                        </button>
                        <span className="w-14 text-center text-sm font-semibold text-slate-900">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.productId, item.sizeLabel, item.quantity + 1)
                          }
                          className="h-11 w-11 rounded-r-full text-slate-700 transition hover:bg-brand-light"
                          aria-label="Increase quantity"
                        >
                          <Plus className="mx-auto h-4 w-4" strokeWidth={1.5} />
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.productId, item.sizeLabel)}
                        className="inline-flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 hover:text-red-500"
                      >
                        <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                        Remove
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          <aside className="rounded-3xl bg-brand-light/70 p-8">
            <h2 className="text-lg font-semibold text-slate-900">Order summary</h2>
            <dl className="mt-6 space-y-4 text-sm text-slate-600">
              <div className="flex justify-between">
                <dt>Subtotal</dt>
                <dd className="font-semibold text-slate-900">{formatCurrency(subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt>Complimentary shipping</dt>
                <dd className="font-semibold text-green-600">Included</dd>
              </div>
              <div className="flex justify-between">
                <dt>Taxes</dt>
                <dd className="text-slate-500">Calculated at checkout</dd>
              </div>
            </dl>
            <div className="mt-6 rounded-2xl bg-white p-6 text-sm text-slate-600">
              <p>
                Need assistance with engraving or bespoke modifications? Email our concierge and we
                will ensure your order is perfected before dispatch.
              </p>
            </div>
            <button className="btn-primary mt-8 w-full bg-slate-900 text-brand-light">
              Proceed to concierge checkout
            </button>
            <p className="mt-4 text-center text-[11px] uppercase tracking-[0.2em] text-slate-500">
              Secure payments · Carbon neutral delivery
            </p>
          </aside>
        </div>
      </div>
    </main>
  );
}
