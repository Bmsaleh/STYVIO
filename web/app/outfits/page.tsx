export default function OutfitsPage() {
  return (
    <main>
      <h1 className="text-2xl mb-4">Wardrobe Planner</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="border border-dashed border-muted aspect-[3/4] rounded" />
        ))}
      </div>
    </main>
  );
}
