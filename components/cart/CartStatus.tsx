'use client';

import Link from 'next/link';
import { useCart } from '@/lib/cart-context';
import { ShoppingBag } from 'lucide-react';
import clsx from 'clsx';

export default function CartStatus() {
  const { totalItems } = useCart();

  return (
    <Link
      href="/cart"
      className="relative inline-flex items-center justify-center rounded-full border border-slate-900 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-900 transition hover:bg-slate-900 hover:text-brand-light"
      aria-label="View cart"
    >
      <ShoppingBag className="mr-2 h-4 w-4" strokeWidth={1.5} />
      Cart
      <span
        className={clsx(
          'ml-2 inline-flex h-6 min-w-[1.5rem] items-center justify-center rounded-full bg-slate-900 px-2 text-[11px] font-semibold leading-none text-brand-light transition',
          totalItems === 0 ? 'opacity-40' : 'opacity-100'
        )}
      >
        {totalItems}
      </span>
    </Link>
  );
}
