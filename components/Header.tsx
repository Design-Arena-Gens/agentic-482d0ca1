'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import CartStatus from './cart/CartStatus';
import { useMemo } from 'react';
import clsx from 'clsx';

const navItems = [
  { label: 'Collections', href: '/#collections' },
  { label: 'Maison', href: '/#maison' },
  { label: 'Philosophy', href: '/#philosophy' },
  { label: 'Cart', href: '/cart' }
];

export default function Header() {
  const pathname = usePathname();

  const isCartActive = useMemo(() => pathname?.startsWith('/cart'), [pathname]);

  return (
    <header className="sticky top-0 z-40 w-full bg-brand-light/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 lg:px-8">
        <Link href="/" className="flex items-center space-x-3">
          <span className="pill">Maison Lumière</span>
        </Link>
        <nav className="hidden items-center space-x-10 text-xs font-semibold uppercase tracking-[0.2em] text-slate-700 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                'transition hover:text-slate-900',
                item.href === '/cart' && isCartActive ? 'text-slate-900' : undefined
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <CartStatus />
      </div>
    </header>
  );
}
