import Link from 'next/link';
import { FiltersBar } from '@/components/filters/FiltersBar';

export default function HomePage() {
  return (
    <main className="space-y-8">
      <section className="grid-12 items-center min-h-[30vh]">
        <div className="col-span-12 md:col-span-7 space-y-4">
          <h1 className="text-4xl md:text-5xl leading-tight">Shop by style. Not brand.</h1>
          <p className="opacity-80">A high-end minimalist fashion search. Personalized by your taste.</p>
          <div className="flex gap-4 pt-2">
            <Link href="/search" className="focus-ring inline-flex px-4 py-2 bg-foreground text-background rounded">Explore</Link>
            <Link href="/account" className="focus-ring inline-flex px-4 py-2 border border-foreground rounded">Style quiz</Link>
          </div>
        </div>
      </section>

      <section>
        <FiltersBar />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="border border-muted aspect-[3/4] rounded bg-white/50" />
          ))}
        </div>
      </section>
    </main>
  );
}
