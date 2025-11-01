'use client';

import { CartProvider } from '@/lib/cart-context';
import { ReactNode } from 'react';

type ProvidersProps = {
  children: ReactNode;
};

export default function Providers({ children }: ProvidersProps) {
  return <CartProvider>{children}</CartProvider>;
}
