import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      hasError: false
    };
  }

  // Detect errors in child components
  static getDerivedStateFromError(error) {
    return {
      hasError: true
    };
  }

  // Log error details
  componentDidCatch(error, errorInfo) {
    console.error("LabTrack Error:", error);
    console.error("Error Details:", errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-slate-100 p-6">
          <div className="bg-white p-10 rounded-2xl shadow-lg text-center max-w-md">

            <h1 className="text-3xl font-bold text-red-600 mb-4">
              Oops! Something went wrong.
            </h1>

            <p className="text-gray-600 mb-6">
              We're sorry. An unexpected error occurred
              in LabTrack. Please try again.
            </p>

            <button
              onClick={() => window.location.reload()}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
            >
              Reload Application
            </button>

          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;