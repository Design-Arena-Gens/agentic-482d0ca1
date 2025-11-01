'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';

const heroImage =
  'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1400&q=80';

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-hero-pattern bg-cover bg-center text-brand-light">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 via-slate-900/60 to-slate-900/20" />
      <div className="relative mx-auto flex max-w-6xl flex-col items-start gap-12 px-6 py-32 lg:flex-row lg:items-center lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="max-w-xl"
        >
          <span className="pill bg-brand-light/20 text-brand-light">
            Limited Release Extrait
          </span>
          <h1 className="mt-6 font-display text-5xl tracking-tight sm:text-6xl">
            Ambre Nocturne
          </h1>
          <p className="mt-6 text-lg leading-8 text-brand-light/80">
            Resinous amber bathed in smoked vanilla, inspired by nights in Marrakesh souks.
            Numbered bottles. Bespoke engraving available.
          </p>
          <div className="mt-10 flex flex-wrap gap-4 text-xs font-semibold uppercase tracking-[0.2em]">
            <Link href="/products/ambre-nocturne" className="btn-primary bg-brand-light text-slate-900">
              Discover the extrait
            </Link>
            <Link href="/cart" className="btn-secondary border-brand-light text-brand-light">
              View cart
            </Link>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.15 }}
          className="relative h-[420px] w-full max-w-sm overflow-hidden rounded-[3.5rem] border border-white/20 bg-white/5 backdrop-blur"
        >
          <Image
            src={heroImage}
            alt="Ambre Nocturne parfum bottle"
            fill
            sizes="(min-width: 1024px) 350px, 100vw"
            className="object-cover object-center transition duration-[4000ms] ease-linear hover:scale-105"
            priority
          />
        </motion.div>
      </div>
    </section>
  );
}
