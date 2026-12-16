import { Link } from 'react-router-dom';
import { Home, Search } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-ivory pt-32 pb-24 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center">
      <div className="w-24 h-24 bg-champagne/20 rounded-full flex items-center justify-center mb-6 text-muted-taupe">
        <Search size={48} strokeWidth={1} />
      </div>
      <h1 className="text-4xl md:text-5xl font-serif text-ink-black mb-4">Page Not Found</h1>
      <p className="text-ink-black/60 mb-8 text-center max-w-md text-lg">
        We couldn't find the page you're looking for. It might have been moved, deleted, or perhaps the URL is incorrect.
      </p>
      <Link
        to="/"
        className="bg-ink-black text-ivory px-8 py-4 rounded-full text-xs font-bold tracking-[0.2em] uppercase hover:bg-ink-black/80 transition-colors flex items-center gap-2"
      >
        <Home size={16} /> Return to Homepage
      </Link>
    </div>
  );
}
