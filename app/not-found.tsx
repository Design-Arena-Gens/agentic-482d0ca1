import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center bg-brand-light px-6 text-center">
      <span className="pill text-slate-700">Page introuvable</span>
      <h1 className="mt-6 font-display text-4xl text-slate-900">We lost the trail of that scent.</h1>
      <p className="mt-4 max-w-lg text-sm leading-6 text-slate-600">
        The page you are looking for may have been archived along with a past release. Please return
        to the collection to continue exploring our fragrances.
      </p>
      <Link href="/" className="btn-primary mt-10 bg-slate-900 text-brand-light">
        Return home
      </Link>
    </main>
  );
}
