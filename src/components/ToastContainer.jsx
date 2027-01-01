import { useEffect, useRef, useState } from 'react'
import { Bookmark, Check, X } from 'lucide-react'

const EXIT_DURATION = 220

function ToastItem({ toast, onDismiss }) {
  const [isLeaving, setIsLeaving] = useState(false)
  const exitTimerRef = useRef(null)

  const requestDismiss = () => {
    if (isLeaving) return
    setIsLeaving(true)
    exitTimerRef.current = window.setTimeout(() => onDismiss(toast.id), EXIT_DURATION)
  }

  useEffect(() => {
    const autoTimer = window.setTimeout(requestDismiss, toast.duration || 3200)
    return () => {
      window.clearTimeout(autoTimer)
      if (exitTimerRef.current) window.clearTimeout(exitTimerRef.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [toast.id, toast.duration])

  const isAdded = toast.type === 'added'

  return (
    <div
      className={`toast toast--${toast.type} ${isLeaving ? 'is-leaving' : ''}`}
      role="status"
      aria-live="polite"
    >
      <span className="toast__icon" aria-hidden="true">
        {isAdded ? <Check size={18} /> : <Bookmark size={18} />}
      </span>
      <div className="toast__content">
        <p className="toast__title">{toast.title}</p>
        <p className="toast__text">{toast.message}</p>
      </div>
      <button
        type="button"
        className="toast__close"
        onClick={requestDismiss}
        aria-label={`Dismiss notification: ${toast.title}`}
        title="Dismiss"
      >
        <X size={16} />
      </button>
      <span className="toast__timer" aria-hidden="true" />
    </div>
  )
}

/**
 * ToastContainer
 * Accessible, auto-dismissing notifications for watchlist actions.
 * The wrapper ignores pointer events so page scrolling is never blocked.
 */
function ToastContainer({ toasts, onDismiss }) {
  return (
    <div className="toast-stack" aria-live="polite" aria-label="Notifications">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onDismiss={onDismiss} />
      ))}
    </div>
  )
}

export default ToastContainer
