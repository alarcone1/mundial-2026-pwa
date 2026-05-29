import Countdown from './components/Countdown'
import InstallPrompt from './components/InstallPrompt'
import logoMundial from './assets/logo_mundial.png'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-6">
      <main className="w-full max-w-[800px] mx-auto">
        <div className="glass-card p-6 sm:p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-wide mb-2">
              Mundial 2026
            </h1>
            <p 
              className="text-lg font-semibold bg-clip-text text-transparent animate-wave-text"
              style={{
                backgroundImage: 'linear-gradient(to right, #FCD116, #003893, #CE1126, #FCD116)',
                backgroundSize: '200% auto',
                WebkitBackgroundClip: 'text',
              }}
            >
              Cuenta regresiva al partido inaugural y a nuestra POLLA
            </p>
          </div>

          <Countdown logoSrc={logoMundial} />

          <div className="colombia-divider mt-8 mb-4" />

          <footer className="text-center">
            <p className="text-xs text-white/40">
              Hecho con pasión por Colombia 🇨🇴
            </p>
          </footer>
        </div>
      </main>

      <InstallPrompt />
    </div>
  )
}
