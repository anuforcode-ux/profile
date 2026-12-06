import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#080B14] px-4 text-[#F8FAFC]">
      <div className="glass-panel max-w-md rounded-3xl p-8 text-center">
        <p className="font-mono text-xs uppercase tracking-widest text-[#38BDF8]">Error 404</p>
        <h1 className="mt-2 font-display text-3xl font-bold">Page Not Found</h1>
        <p className="mt-3 text-sm text-textMuted">
          The route you requested does not exist on this portfolio.
        </p>
        <div className="mt-6">
          <Link to="/" className="btn-primary">
            <ArrowLeft className="h-4 w-4" />
            Back Home
          </Link>
        </div>
      </div>
    </div>
  );
}
