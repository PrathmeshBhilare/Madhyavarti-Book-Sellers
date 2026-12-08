import { Component, type ErrorInfo, type ReactNode } from 'react'
import { AlertTriangle, RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
  errorMessage: string
}

/** Top-level React error boundary preventing full white-screen crashes. */
export class ErrorBoundary extends Component<Props, State> {
  state: State = {
    hasError: false,
    errorMessage: '',
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      errorMessage: error.message || 'An unexpected rendering error occurred.',
    }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application boundary caught error:', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-parchment p-6">
          <div className="max-w-md rounded-xs border border-stone bg-ivory p-8 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-burgundy-soft text-burgundy">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <h1 className="font-serif text-2xl font-semibold text-charcoal">
              Something went wrong
            </h1>
            <p className="mt-2 text-sm text-warm-grey">{this.state.errorMessage}</p>
            <Button
              className="mt-6"
              onClick={() => {
                this.setState({ hasError: false, errorMessage: '' })
                window.location.href = '/'
              }}
            >
              <RotateCcw className="h-4 w-4" />
              Return to homepage
            </Button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
