import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, Home, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-ivory flex flex-col items-center justify-center p-4">
          <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-lg border border-ink-black/5 text-center">
            <div className="w-16 h-16 bg-[#A34A42]/10 text-[#A34A42] rounded-full flex items-center justify-center mx-auto mb-6">
              <AlertTriangle size={32} />
            </div>
            <h1 className="text-2xl font-serif text-ink-black mb-3">Something went wrong</h1>
            <p className="text-sm text-ink-black/60 mb-8">
              We're sorry, but we encountered an unexpected error while loading this section.
            </p>
            <div className="flex flex-col gap-3">
              <button
                onClick={() => window.location.reload()}
                className="w-full py-3 rounded-full bg-ink-black text-ivory text-xs font-bold tracking-widest uppercase flex justify-center items-center gap-2 hover:bg-ink-black/80 transition-colors"
              >
                <RefreshCw size={14} /> Try Again
              </button>
              <Link
                to="/"
                onClick={() => this.setState({ hasError: false })}
                className="w-full py-3 rounded-full border border-ink-black/20 text-ink-black text-xs font-bold tracking-widest uppercase flex justify-center items-center gap-2 hover:border-ink-black transition-colors"
              >
                <Home size={14} /> Go to Homepage
              </Link>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
