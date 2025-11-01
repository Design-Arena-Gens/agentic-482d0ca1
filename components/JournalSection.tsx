import Link from 'next/link';

const journalEntries = [
  {
    title: 'Behind the Maceration: Aging Ambre Nocturne',
    excerpt:
      'Discover how careful temperature control and oak resting unlock the molten richness that defines our signature amber extrait.',
    href: '/#journal'
  },
  {
    title: 'A Palette of Light: Crafting Ciel Azur',
    excerpt:
      'From calone to mimosa absolute, learn how our perfumers capture the prismatic tones of Mediterranean skies.',
    href: '/#journal'
  },
  {
    title: 'Responsible Sourcing in Laos',
    excerpt:
      'Maison Lumière partners with local growers to cultivate benzoin responsibly, ensuring both quality and community prosperity.',
    href: '/#journal'
  }
];

export default function JournalSection() {
  return (
    <section className="bg-brand-light py-24" id="journal">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="pill text-slate-600">Fragrance Journal</span>
            <h2 className="mt-4 font-display text-4xl text-slate-900">From our atelier diaries</h2>
          </div>
          <Link className="btn-secondary border-slate-900 text-slate-900" href="/#">
            Explore stories
          </Link>
        </div>
        <div className="mt-12 grid gap-10 lg:grid-cols-3">
          {journalEntries.map((entry) => (
            <article
              key={entry.title}
              className="flex h-full flex-col rounded-3xl bg-white p-8 shadow-card ring-1 ring-black/5"
            >
              <h3 className="font-display text-2xl text-slate-900">{entry.title}</h3>
              <p className="mt-4 text-sm leading-6 text-slate-600">{entry.excerpt}</p>
              <Link
                href={entry.href}
                className="mt-auto inline-flex items-center text-sm font-semibold uppercase tracking-[0.2em] text-slate-900"
              >
                Read journal →
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
