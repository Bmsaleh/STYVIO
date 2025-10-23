import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Stylvio — Google-for-Style',
  description: 'Shop by style. Minimalist fashion discovery.',
  themeColor: '#3a7b99',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="container">
          <header className="py-6 flex items-center justify-between">
            <a href="/" className="text-xl font-semibold">Stylvio</a>
            <nav className="text-sm opacity-80 flex gap-4">
              <a href="/search">Search</a>
              <a href="/outfits">Outfits</a>
              <a href="/community">Community</a>
              <a href="/blog">Blog</a>
              <a href="/account">Account</a>
            </nav>
          </header>
          <div role="region" aria-label="Consent" className="my-2 text-xs opacity-80">
            <span>We use cookies for analytics and personalization with consent.</span>
          </div>
          {children}
          <footer className="py-10 text-sm opacity-70 border-t border-muted mt-10">
            <div className="flex gap-6">
              <a href="/privacy">Privacy</a>
              <a href="/terms">Terms</a>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
