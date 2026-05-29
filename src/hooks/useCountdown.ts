import { useState, useEffect } from 'react'

const KICKOFF_TIMESTAMP = new Date('2026-06-11T15:00:00-05:00').getTime()

interface CountdownState {
  days: number
  hours: number
  minutes: number
  seconds: number
  completed: boolean
}

function calculateTimeLeft(): CountdownState {
  const now = Date.now()
  const difference = KICKOFF_TIMESTAMP - now

  if (difference <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      completed: true,
    }
  }

  const days = Math.floor(difference / (1000 * 60 * 60 * 24))
  const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
  const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60))
  const seconds = Math.floor((difference % (1000 * 60)) / 1000)

  return {
    days,
    hours,
    minutes,
    seconds,
    completed: false,
  }
}

export function useCountdown(): CountdownState {
  const [timeLeft, setTimeLeft] = useState<CountdownState>(calculateTimeLeft)

  useEffect(() => {
    if (timeLeft.completed) {
      return
    }

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft())
    }, 1000)

    return () => clearInterval(timer)
  }, [timeLeft.completed])

  return timeLeft
}
