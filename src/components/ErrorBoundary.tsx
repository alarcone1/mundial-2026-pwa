import { Component, ReactNode, ErrorInfo } from 'react'

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
  error: Error | null
}

export default class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Error capturado por ErrorBoundary:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-azul-profundo flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-colombia-rojo/10 border-2 border-colombia-rojo rounded-2xl p-8 text-center">
            <h1 className="text-3xl font-bold text-colombia-rojo mb-4">
              Algo salió mal
            </h1>
            <p className="text-white mb-6">
              Hubo un error al cargar la aplicación. Por favor, recarga la página.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="bg-colombia-amarillo text-azul-profundo font-bold px-6 py-3 rounded-full
                         hover:scale-105 transition-transform duration-200 min-h-[48px]"
            >
              Recargar página
            </button>
            {this.state.error && (
              <details className="mt-6 text-left">
                <summary className="text-gray-400 text-sm cursor-pointer">
                  Detalles técnicos
                </summary>
                <pre className="mt-2 p-3 bg-black/30 rounded text-xs text-gray-300 overflow-auto">
                  {this.state.error.toString()}
                </pre>
              </details>
            )}
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
