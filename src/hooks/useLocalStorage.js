import { useCallback } from 'react'

export function useLocalStorage(key) {
  const readValue = useCallback(
    (fallback = null) => {
      try {
        const stored = window.localStorage.getItem(key)
        return stored ? JSON.parse(stored) : fallback
      } catch {
        return fallback
      }
    },
    [key],
  )

  const writeValue = useCallback(
    (value) => {
      try {
        window.localStorage.setItem(key, JSON.stringify(value))
      } catch {
        // Ignore localStorage quota/permissions errors.
      }
    },
    [key],
  )

  return { readValue, writeValue }
}
