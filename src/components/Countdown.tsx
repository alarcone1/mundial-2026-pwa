import { useCountdown } from '../hooks/useCountdown'

interface CountdownProps {
  logoSrc: string
}

function padNumber(num: number): string {
  return num.toString().padStart(2, '0')
}

export default function Countdown({ logoSrc }: CountdownProps) {
  const { days, hours, minutes, seconds, completed } = useCountdown()

  if (completed) {
    return (
      <div className="animate-fade-in text-center px-4">
        <h2 className="text-3xl sm:text-4xl font-bold text-colombia-red mb-4 animate-pulse-slow">
          ¡EL MUNDIAL HA COMENZADO!
        </h2>
        <p className="text-lg text-colombia-yellow">
          El sueño de toda una nación está en juego
        </p>
      </div>
    )
  }

  return (
      <div className="animate-fade-in">
      <div className="relative">
        <div className="grid grid-cols-2 gap-10 sm:gap-12">
          <div className="counter-card min-h-[180px] sm:min-h-[200px]">
            <span className="counter-digit">{days}</span>
            <span className="counter-label">Días</span>
          </div>
          
          <div className="counter-card min-h-[180px] sm:min-h-[200px]">
            <span className="counter-digit">{padNumber(hours)}</span>
            <span className="counter-label">Horas</span>
          </div>
          
          <div className="counter-card min-h-[180px] sm:min-h-[200px]">
            <span className="counter-digit">{padNumber(minutes)}</span>
            <span className="counter-label">Minutos</span>
          </div>
          
          <div className="counter-card min-h-[180px] sm:min-h-[200px]">
            <span className="counter-digit">{padNumber(seconds)}</span>
            <span className="counter-label">Segundos</span>
          </div>
        </div>

        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
          <img 
            src={logoSrc} 
            alt="Logo Mundial 2026" 
            className="w-[65%] sm:w-[55%] h-auto object-contain drop-shadow-[0_10px_40px_rgba(0,0,0,0.9)]"
          />
        </div>
      </div>

      <p className="text-center text-xs text-white/40 mt-5 tracking-wide">
        11 de junio de 2026 · 15:00 (Hora Colombia)
      </p>
    </div>
  )
}
