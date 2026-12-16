import React from 'react'

class ErrorBoundary extends React.Component {

    constructor(props) {
        super(props);

        this.state = {
            hasError: false
        };
    }

    static getDerivedStateFromError(error) {

        return {
            hasError: true
        };
    }

    componentDidCatch(error, errorInfo) {
        console.error("Application Error:", error);
        console.error("Error Details:", errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">

                    <div className="bg-white p-8 rounded-lg shadow-sm text-center max-w-md">

                        <h2 className="text-2xl font-bold text-[#172d4d] mb-3">
                            Something went Wrong!
                        </h2>

                        <p className="text-gray-500 mb-5">
                            An unexpected error occurred. Please refresh the application.
                        </p>

                        <button
                            onClick={() => window.location.reload()}
                            className="bg-[#2563eb] text-white px-5 py-2 rounded-lg"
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

export default ErrorBoundary