import { useState, useEffect, useRef } from 'react'

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

export default function InstallPrompt() {
  const [showPrompt, setShowPrompt] = useState(false)
  const promptEventRef = useRef<BeforeInstallPromptEvent | null>(null)

  useEffect(() => {
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches
    if (isStandalone) {
      return
    }

    const handler = (e: Event) => {
      e.preventDefault()
      promptEventRef.current = e as BeforeInstallPromptEvent
      setShowPrompt(true)
    }

    window.addEventListener('beforeinstallprompt', handler)

    return () => {
      window.removeEventListener('beforeinstallprompt', handler)
    }
  }, [])

  const handleInstall = async () => {
    if (!promptEventRef.current) {
      return
    }

    try {
      await promptEventRef.current.prompt()
      const choiceResult = await promptEventRef.current.userChoice
      
      if (choiceResult.outcome === 'dismissed') {
        setShowPrompt(false)
      }
      
      promptEventRef.current = null
    } catch (error) {
      console.error('Error al instalar:', error)
      setShowPrompt(false)
    }
  }

  if (!showPrompt) {
    return null
  }

  return (
    <button
      onClick={handleInstall}
      className="fixed bottom-6 left-1/2 -translate-x-1/2 
                 bg-colombia-yellow text-bg-deep
                 font-bold text-base px-7 py-4 rounded-full
                 shadow-[0_8px_30px_rgba(252,209,22,0.35)]
                 hover:shadow-[0_12px_40px_rgba(252,209,22,0.5)]
                 active:scale-95
                 transition-all duration-200 ease-out
                 min-h-[48px] min-w-[220px]
                 animate-fade-in z-50"
      aria-label="Instalar aplicación"
    >
      📲 Instalar App (un solo toque)
    </button>
  )
}
