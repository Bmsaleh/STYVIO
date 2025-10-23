import Link from 'next/link';

export default function BlogPage() {
  return (
    <main className="space-y-6">
      <h1 className="text-2xl">Journal</h1>
      <ul className="space-y-2">
        <li><Link href="/blog/minimal-wardrobe">Building a Minimal Wardrobe</Link></li>
      </ul>
    </main>
  );
}
