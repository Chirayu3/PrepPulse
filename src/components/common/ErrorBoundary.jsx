import { Component } from "react";

/* Class component is required by React to catch rendering errors in child components */
class ErrorBoundary extends Component {

    constructor(props) {
        super(props);

        this.state = {
            hasError: false
        };
    }

    /* Updates state so the next render shows the fallback UI instead of crashing */
    static getDerivedStateFromError() {

        const nextState = {
            hasError: true
        };

        return nextState;
    }

    /* Side-effect hook for logging the error details (e.g., to console or monitoring) */
    componentDidCatch(error, errorInfo) {
        console.log("ErrorBoundary caught:", error, errorInfo);
    }

    render() {

        if (this.state.hasError) {
            return (
                <div className="flex min-h-screen items-center justify-center bg-slate-950 p-6 text-slate-100">
                    <div className="max-w-md rounded-xl border border-slate-800 bg-slate-900 p-6 text-center">
                        <h2 className="text-lg font-semibold">Something went wrong</h2>
                        <p className="mt-2 text-sm text-slate-400">
                            Please refresh the page to continue.
                        </p>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;