export default function ProductPage({ params }: { params: { slug: string } }) {
  return (
    <main className="grid-12 gap-6">
      <div className="col-span-12 md:col-span-6 aspect-[3/4] bg-white/50 border border-muted rounded" />
      <div className="col-span-12 md:col-span-6 space-y-4">
        <h1 className="text-2xl">Product {params.slug}</h1>
        <button className="focus-ring inline-flex px-4 py-2 bg-foreground text-background rounded">Shop</button>
      </div>
    </main>
  );
}
