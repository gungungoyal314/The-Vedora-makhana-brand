import { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = {
    hasError: false,
    message: '',
  };

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Storefront error boundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAF8F4] text-[#1C1817] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white border border-[#6B0F1A]/15 rounded-xl p-8 text-center shadow-sm">
            <h1 className="font-display text-3xl font-semibold text-[#6B0F1A] mb-3">
              Something went wrong
            </h1>
            <p className="text-sm text-[#655B56] mb-6 leading-relaxed">
              We encountered an unexpected issue while loading THE VEDORA storefront. Please reload the page to continue shopping.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-6 py-2.5 bg-[#6B0F1A] text-white text-sm font-medium rounded-lg hover:bg-[#520A13] transition-colors cursor-pointer"
            >
              Reload Storefront
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
