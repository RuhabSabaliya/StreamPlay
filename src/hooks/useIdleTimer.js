import { useCallback, useEffect, useRef, useState } from 'react'

export function useIdleTimer(timeout = 3000) {
  const [isIdle, setIsIdle] = useState(false)
  const timerRef = useRef(null)

  const armTimer = useCallback(() => {
    window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setIsIdle(true), timeout)
  }, [timeout])

  const resetTimer = useCallback(() => {
    setIsIdle(false)
    armTimer()
  }, [armTimer])

  useEffect(() => {
    armTimer()
    return () => window.clearTimeout(timerRef.current)
  }, [armTimer])

  return {
    isIdle,
    registerActivity: resetTimer,
  }
}
