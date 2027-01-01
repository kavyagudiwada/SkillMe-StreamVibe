import { useEffect, useRef, useState } from 'react'
import { X, Film, AlertCircle, Volume2 } from 'lucide-react'

/**
 * VideoModal
 * Cinematic trailer modal using a native HTML5 video element.
 * Each show can provide its own local trailer (videoSrc).
 *
 * - Plays automatically after the user opens the modal (user click gesture).
 * - Cleans up playback when closed.
 * - Shows a friendly fallback when the local video file is missing.
 */
function VideoModal({
  isOpen,
  onClose,
  title = 'Featured Trailer',
  videoSrc = '/videos/trailer.mp4',
  poster = 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1600&q=80',
}) {
  const modalRef = useRef(null)
  const closeButtonRef = useRef(null)
  const videoRef = useRef(null)
  const [videoError, setVideoError] = useState(false)
  const [isReady, setIsReady] = useState(false)
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose

  useEffect(() => {
    if (!isOpen) {
      setVideoError(false)
      setIsReady(false)
      return undefined
    }

    // Reset state when a new trailer is opened.
    setVideoError(false)
    setIsReady(false)

    const timer = window.setTimeout(() => {
      closeButtonRef.current?.focus()
    }, 60)

    // Attempt playback after open. Triggered by a user click (Play Trailer).
    const playTimer = window.setTimeout(() => {
      const video = videoRef.current
      if (!video) return
      const playPromise = video.play()
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Autoplay may be blocked on some browsers/settings; controls remain available.
        })
      }
    }, 140)

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onCloseRef.current()
      }
    }
    // Outside clicks close the modal without blocking page scrolling.
    const handleOutsidePointer = (event) => {
      if (!modalRef.current?.contains(event.target)) {
        event.preventDefault()
        event.stopPropagation()
        onCloseRef.current()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('mousedown', handleOutsidePointer, true)
    window.addEventListener('click', handleOutsidePointer, true)

    return () => {
      window.clearTimeout(timer)
      window.clearTimeout(playTimer)
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('mousedown', handleOutsidePointer, true)
      window.removeEventListener('click', handleOutsidePointer, true)

      // Proper cleanup: pause and reset playback when the modal closes.
      const video = videoRef.current
      if (video) {
        video.pause()
        video.currentTime = 0
      }
    }
  }, [isOpen, onClose, videoSrc])

  if (!isOpen) return null

  return (
    <div
      className="modal-backdrop modal-backdrop--cinema"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div className="modal modal--video" ref={modalRef}>
        <div className="modal__header">
          <div className="modal__title-wrap">
            <span className="modal__eyebrow">
              <Film size={14} aria-hidden="true" />
              StreamVibe Trailer
            </span>
            <h2 className="modal__title">{title}</h2>
          </div>
          <button
            type="button"
            className="icon-btn icon-btn--glass modal__close"
            onClick={onClose}
            aria-label="Close trailer"
            ref={closeButtonRef}
          >
            <X size={20} />
          </button>
        </div>

        <div className="modal__body">
          <div className={`video-frame ${isReady ? 'is-ready' : ''}`}>
            {!videoError ? (
              <>
                <video
                  key={videoSrc}
                  ref={videoRef}
                  className="video-player"
                  controls
                  autoPlay
                  playsInline
                  preload="metadata"
                  poster={poster}
                  onLoadedData={() => setIsReady(true)}
                  onError={() => setVideoError(true)}
                >
                  <source src={videoSrc} type="video/mp4" />
                  Your browser does not support the HTML5 video tag.
                </video>
                <div className="video-frame__badge" aria-hidden="true">
                  <Volume2 size={14} />
                  <span>Original Trailer</span>
                </div>
              </>
            ) : (
              <div className="video-placeholder" role="status" aria-live="polite">
                <div className="video-placeholder__icon">
                  <AlertCircle size={28} />
                </div>
                <p className="video-placeholder__eyebrow">Trailer unavailable locally</p>
                <h3 className="video-placeholder__title">Add a trailer to play this preview</h3>
                <p className="video-placeholder__text">
                  This cinematic preview uses a local MP4 file (no copyrighted studio trailer).
                  To enable playback, add your own trailer video here:
                </p>
                <code className="video-placeholder__path">public{videoSrc}</code>
                <p className="video-placeholder__text video-placeholder__text--muted">
                  Once the file is added, click <strong>Play Trailer</strong> again to watch it in
                  the native HTML5 player.
                </p>
                <details className="video-placeholder__details">
                  <summary>Developer note</summary>
                  <div className="video-placeholder__hint">
                    <span className="video-placeholder__hint-label">Expected player:</span>
                    <code>
                      &lt;video controls autoPlay playsInline poster="..."&gt;
                      &lt;source src="{videoSrc}" type="video/mp4" /&gt;
                      &lt;/video&gt;
                    </code>
                  </div>
                </details>
              </div>
            )}
          </div>

          <div className="modal__meta">
            <p className="modal__caption">
              <span className={`modal__caption-dot ${videoError ? 'is-warning' : ''}`} aria-hidden="true" />
              {videoError
                ? `Local trailer file not found (${videoSrc}). Showing setup instructions.`
                : `Playing local trailer: ${videoSrc}`}
            </p>
            <p className="modal__note">Use your own non-copyrighted MP4 trailer.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default VideoModal
