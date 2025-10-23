import { FiltersBar } from '@/components/filters/FiltersBar';

export default function SearchPage() {
  return (
    <main className="space-y-4">
      <FiltersBar />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[...Array(16)].map((_, i) => (
          <div key={i} className="border border-muted aspect-[3/4] rounded bg-white/50" />
        ))}
      </div>
    </main>
  );
}
