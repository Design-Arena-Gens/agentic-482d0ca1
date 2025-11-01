import Link from 'next/link';

const footerLinks = [
  {
    title: 'Maison',
    links: [
      { label: 'Our Story', href: '/#maison' },
      { label: 'Atelier', href: '/#atelier' },
      { label: 'Press', href: '/#press' }
    ]
  },
  {
    title: 'Client Care',
    links: [
      { label: 'Bespoke Consultations', href: '/#bespoke' },
      { label: 'Shipping & Returns', href: '/#shipping' },
      { label: 'Contact', href: 'mailto:concierge@maisonlumiere.com' }
    ]
  },
  {
    title: 'Discover',
    links: [
      { label: 'Discovery Set', href: '/products/ambre-nocturne' },
      { label: 'Fragrance Journal', href: '/#journal' },
      { label: 'Gift Concierge', href: '/#gifting' }
    ]
  }
];

export default function Footer() {
  return (
    <footer className="bg-slate-900 py-16 text-brand-light" id="maison">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <span className="pill bg-white/20 text-brand-light">Maison Lumière</span>
          <p className="mt-4 text-sm leading-6 text-brand-light/80">
            Haute parfumerie born in Paris and composed in Grasse. Ethical sourcing, limited
            batches, artistry in every drop.
          </p>
        </div>
        {footerLinks.map((column) => (
          <div key={column.title}>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-light/80">
              {column.title}
            </h3>
            <ul className="mt-4 space-y-3">
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-brand-light/70 transition hover:text-brand-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mx-auto mt-12 flex max-w-6xl flex-col items-center justify-between gap-4 border-t border-white/10 px-6 pt-6 text-xs text-brand-light/60 sm:flex-row lg:px-8">
        <p>© {new Date().getFullYear()} Maison Lumière. All rights reserved.</p>
        <div className="flex items-center space-x-6">
          <Link href="/#privacy" className="hover:text-brand-light">
            Privacy
          </Link>
          <Link href="/#terms" className="hover:text-brand-light">
            Terms
          </Link>
        </div>
      </div>
    </footer>
  );
}
