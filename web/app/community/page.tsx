export default function CommunityPage() {
  return (
    <main className="space-y-6">
      <h1 className="text-2xl">Community Trends</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="border border-muted rounded p-3 space-y-2">
            <div className="text-sm opacity-60">City {i % 4}</div>
            <div className="font-medium">Trending: Monochrome</div>
          </div>
        ))}
      </div>
    </main>
  );
}
