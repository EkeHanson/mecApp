import React from 'react'

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught error:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 px-6 py-20">
          <div className="max-w-xl rounded-[2rem] border border-slate-200 bg-white p-12 text-center shadow-xl">
            <p className="text-sm uppercase tracking-[0.3em] text-autoOrange">Application error</p>
            <h1 className="mt-4 text-3xl font-semibold text-navy">Something went wrong.</h1>
            <p className="mt-4 text-sm text-gray-600">Refresh the page or return to the homepage to continue.</p>
            <div className="mt-8 flex justify-center gap-3">
              <a href="/" className="inline-flex items-center justify-center rounded-full bg-autoOrange px-6 py-3 text-sm font-semibold text-white hover:brightness-105">Go Home</a>
              <button onClick={() => window.location.reload()} className="inline-flex items-center justify-center rounded-full border border-slate-200 px-6 py-3 text-sm font-semibold text-navy hover:bg-slate-100">Reload</button>
            </div>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
