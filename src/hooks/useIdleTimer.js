import { useCallback, useEffect, useRef, useState } from 'react'

export function useIdleTimer(timeout = 3000) {
  const [isIdle, setIsIdle] = useState(false)
  const timerRef = useRef(null)

  const resetTimer = useCallback(() => {
    setIsIdle(false)
    window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setIsIdle(true), timeout)
  }, [timeout])

  useEffect(() => {
    resetTimer()
    return () => window.clearTimeout(timerRef.current)
  }, [resetTimer])

  return {
    isIdle,
    registerActivity: resetTimer,
  }
}
