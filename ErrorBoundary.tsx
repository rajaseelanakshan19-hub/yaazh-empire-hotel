import { Component, ErrorInfo, ReactNode } from 'react';
import { YaazhLogo } from './TamilMotifs';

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
    console.error('Application ErrorBoundary:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#170D08] text-[#FAF6F0] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-[#24150E] border border-[#C89D54]/35 rounded-sm p-8 text-center space-y-4 shadow-2xl">
            <div className="flex justify-center">
              <YaazhLogo size="lg" />
            </div>
            <h1 className="font-serif text-2xl font-semibold text-[#E2C382]">
              Yaazh Empire Hotel
            </h1>
            <p className="text-sm text-[#FAF6F0]/80 leading-relaxed">
              We encountered an unexpected interruption while loading your concierge session.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-6 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#170D08] bg-gradient-to-r from-[#E2C382] to-[#C89D54] rounded-sm cursor-pointer"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
