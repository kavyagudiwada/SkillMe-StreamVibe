import { useEffect, useMemo, useRef, useState } from 'react'
import { Lock, ShieldCheck, X } from 'lucide-react'

const MATH_QUESTIONS = [
  { a: 3, b: 4 },
  { a: 5, b: 2 },
  { a: 6, b: 3 },
  { a: 4, b: 5 },
]

/**
 * ParentExitModal
 * A simple grown-up check so children cannot accidentally leave Kids Mode.
 * Only the correct answer unlocks the exit button.
 */
function ParentExitModal({ isOpen, onCancel, onConfirm }) {
  const [answer, setAnswer] = useState('')
  const [error, setError] = useState('')
  const inputRef = useRef(null)
  const dialogRef = useRef(null)
  const question = useMemo(() => {
    const index = Math.floor(Math.random() * MATH_QUESTIONS.length)
    return MATH_QUESTIONS[index]
  }, [isOpen])
  const expected = question.a + question.b

  useEffect(() => {
    if (!isOpen) return undefined
    setAnswer('')
    setError('')
    const timer = window.setTimeout(() => inputRef.current?.focus(), 60)

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onCancel()
    }
    const handleOutsidePointer = (event) => {
      if (!dialogRef.current?.contains(event.target)) onCancel()
    }
    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('mousedown', handleOutsidePointer, true)
    window.addEventListener('click', handleOutsidePointer, true)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('mousedown', handleOutsidePointer, true)
      window.removeEventListener('click', handleOutsidePointer, true)
    }
  }, [isOpen, onCancel])

  if (!isOpen) return null

  const handleSubmit = (event) => {
    event.preventDefault()
    if (Number(answer.trim()) === expected) {
      onConfirm()
    } else {
      setError('Not quite! Grown-ups can try again.')
      setAnswer('')
      inputRef.current?.focus()
    }
  }

  return (
    <div
      className="kids-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="parent-exit-title"
      aria-describedby="parent-exit-desc"
    >
      <div className="parent-exit" ref={dialogRef}>
        <button
          type="button"
          className="kids-modal__close"
          onClick={onCancel}
          aria-label="Cancel exiting Kids Mode"
        >
          <X size={20} />
        </button>

        <div className="parent-exit__badge" aria-hidden="true">
          <ShieldCheck size={26} />
        </div>
        <p className="parent-exit__eyebrow">Grown-up check</p>
        <h2 className="parent-exit__title" id="parent-exit-title">
          Leaving STREAMVIBE Kids?
        </h2>
        <p className="parent-exit__text" id="parent-exit-desc">
          Kids Mode is a safe little space. To return to the main StreamVibe experience, solve this
          quick grown-up question.
        </p>

        <form className="parent-exit__form" onSubmit={handleSubmit}>
          <label className="parent-exit__question" htmlFor="parent-exit-answer">
            <Lock size={15} aria-hidden="true" />
            <span>
              What is <strong>{question.a} + {question.b}</strong>?
            </span>
          </label>
          <input
            id="parent-exit-answer"
            ref={inputRef}
            type="number"
            inputMode="numeric"
            className="parent-exit__input"
            placeholder="Type your answer"
            value={answer}
            onChange={(event) => {
              setAnswer(event.target.value)
              if (error) setError('')
            }}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'parent-exit-error' : undefined}
          />
          {error && (
            <p className="parent-exit__error" id="parent-exit-error" role="alert">
              {error}
            </p>
          )}
          <div className="parent-exit__actions">
            <button type="submit" className="kids-btn kids-btn--primary">
              <span>Exit Kids Mode</span>
            </button>
            <button type="button" className="kids-btn kids-btn--soft" onClick={onCancel}>
              <span>Stay in Kids Mode</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ParentExitModal
