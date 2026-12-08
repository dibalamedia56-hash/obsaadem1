import { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export default class ErrorBoundary extends Component<Props, State> {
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
    console.error('ErrorBoundary caught error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#050505] text-[#F4F1EA] flex items-center justify-center p-6">
          <div className="max-w-md w-full p-8 rounded-2xl bg-[#0D0D10] border border-[#D4AF37]/30 space-y-5 text-center">
            <p className="text-xs font-medium text-[#D4AF37] tracking-widest uppercase">
              OBSA ADEM
            </p>
            <h1 className="font-display text-3xl font-semibold">Something went wrong</h1>
            <p className="text-sm text-[#A39E93] leading-relaxed">
              A security or network error interrupted this action. Please reload or return to the
              portfolio homepage.
            </p>
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => window.location.assign('/')}
                className="px-5 py-2.5 text-xs font-semibold text-[#050505] bg-[#D4AF37] hover:bg-[#E8C967] rounded-lg transition-colors cursor-pointer"
              >
                Return Home
              </button>
              <button
                type="button"
                onClick={() => this.setState({ hasError: false, message: '' })}
                className="px-5 py-2.5 text-xs font-medium text-[#F4F1EA] border border-white/15 rounded-lg hover:border-[#D4AF37] transition-colors cursor-pointer"
              >
                Try Again
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
