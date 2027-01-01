import { useEffect, useState } from 'react'

/**
 * usePersistentState
 * React state synced with localStorage. Both watchlist and viewing progress
 * share this hook so persistence and error handling stay in one place.
 */
export function usePersistentState(key, getInitialValue, sanitize = (value) => value) {
  const [value, setValue] = useState(() => {
    try {
      const raw = window.localStorage.getItem(key)
      if (raw !== null) return sanitize(JSON.parse(raw))
    } catch {
      // Ignore malformed JSON or blocked storage.
    }
    return typeof getInitialValue === 'function' ? getInitialValue() : getInitialValue
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Ignore storage errors in private browsing modes.
    }
  }, [key, value])

  return [value, setValue]
}
