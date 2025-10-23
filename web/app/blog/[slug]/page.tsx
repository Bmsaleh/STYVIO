export default function BlogPost({ params }: { params: { slug: string } }) {
  return (
    <main className="prose max-w-none">
      <h1 className="text-3xl">{params.slug.replaceAll('-', ' ')}</h1>
      <p className="opacity-80">MDX blog placeholder with SEO schema soon.</p>
    </main>
  );
}
