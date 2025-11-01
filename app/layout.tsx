import type { Metadata } from 'next';
import './globals.css';
import { Inter, Playfair_Display } from 'next/font/google';
import Providers from './providers';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body'
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display'
});

export const metadata: Metadata = {
  title: 'Maison Lumière | Haute Parfumerie',
  description:
    'Maison Lumière crafts immersive fragrances blending rare naturals with modern perfumery. Discover extrait parfums, discovery sets, and limited releases.',
  metadataBase: new URL('https://agentic-482d0ca1.vercel.app'),
  openGraph: {
    title: 'Maison Lumière | Haute Parfumerie',
    description:
      'Maison Lumière crafts immersive fragrances blending rare naturals with modern perfumery.',
    url: 'https://agentic-482d0ca1.vercel.app',
    siteName: 'Maison Lumière',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80'
      }
    ],
    locale: 'en_US',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Maison Lumière | Haute Parfumerie',
    description:
      'Discover limited edition extrait parfums inspired by art, travel, and luminous memories.'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen bg-brand-light font-body text-slate-900 antialiased">
        <Providers>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
