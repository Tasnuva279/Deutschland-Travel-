import { Component, type ReactNode } from "react";
import { Compass } from "lucide-react";

interface Props {
  children: ReactNode;
}
interface State {
  hasError: boolean;
}

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    // In a real product this would report to an error service.
    console.warn("Deutschland Kompass AI caught a render error", error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="mx-auto flex min-h-[70vh] max-w-lg flex-col items-center justify-center px-5 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-mahogany text-cream">
            <Compass size={30} />
          </span>
          <h1 className="mt-6 font-display text-2xl font-semibold text-mahogany">
            Let's find our bearings again
          </h1>
          <p className="mt-3 text-charcoal-soft">
            Something unexpected happened on this screen. Head back to the start and we will plan a
            fresh Germany journey.
          </p>
          <a href="/" className="btn-primary mt-6">
            Back to the start
          </a>
        </div>
      );
    }
    return this.props.children;
  }
}
