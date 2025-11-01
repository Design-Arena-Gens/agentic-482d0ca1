import Image from 'next/image';

const features = [
  {
    title: 'Artistry & Science',
    description:
      'Our perfumers blend rare absolutes with cutting-edge molecules to craft olfactory compositions with exceptional longevity and sillage.',
    image:
      'https://images.unsplash.com/photo-1524135329990-07660cd5bf10?auto=format&fit=crop&w=900&q=80'
  },
  {
    title: 'Ethical Sourcing',
    description:
      'We partner with traceable cooperatives across Grasse, Madagascar, and Laos to ensure regenerative harvesting and fair compensation.',
    image:
      'https://images.unsplash.com/photo-1517635207490-0ccb5f23ed9e?auto=format&fit=crop&w=900&q=80'
  },
  {
    title: 'Maison Services',
    description:
      'Enjoy complimentary engraving, bespoke consultations with our fragrance concierge, and atelier previews of limited releases.',
    image:
      'https://images.unsplash.com/photo-1513708929605-6dd0e1ad2be0?auto=format&fit=crop&w=900&q=80'
  }
];

export default function ExperienceSection() {
  return (
    <section id="philosophy" className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="pill text-slate-600">Maison Experience</span>
          <h2 className="mt-6 font-display text-4xl text-slate-900">Beyond the bottle</h2>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            Maison Lumière exists where perfumery becomes storytelling. Each release is composed in
            micro-batches, aged in oak, and decanted by hand for a deeply personal ritual.
          </p>
        </div>
        <div className="mt-16 grid gap-10 lg:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="flex flex-col overflow-hidden rounded-3xl bg-brand-light/50 ring-1 ring-black/5"
            >
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={feature.image}
                  alt={feature.title}
                  fill
                  sizes="(min-width: 1024px) 330px, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-8">
                <h3 className="font-display text-2xl text-slate-900">{feature.title}</h3>
                <p className="mt-4 text-sm leading-6 text-slate-600">{feature.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
