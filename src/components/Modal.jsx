import { useCallback, useEffect, useRef } from 'react'
import { X } from 'lucide-react'

export function Modal({
  className = '',
  titleId,
  closeLabel,
  onClose,
  origin,
  children,
}) {
  const dialog = useRef(null)
  const content = useRef(null)
  const closing = useRef(false)
  const openAnimation = useRef(null)
  const closeAnimation = useRef(null)

  const reduceMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const getOpenMorphFrames = useCallback(() => {
    const panel = content.current

    if (!panel || !origin) {
      return [
        {
          opacity: 0,
          transform: 'translateY(20px) scale(0.88)',
          borderRadius: '999px',
        },
        {
          opacity: 1,
          transform: 'translateY(0) scale(1)',
          borderRadius: '1.15rem',
        },
      ]
    }

    const bounds = panel.getBoundingClientRect()
    const panelCenterX = bounds.left + bounds.width / 2
    const panelCenterY = bounds.top + bounds.height / 2

    const translateX = origin.x - panelCenterX
    const translateY = origin.y - panelCenterY

    return [
      {
        opacity: 0.16,
        transform:
          `translate3d(${translateX}px, ${translateY}px, 0) ` +
          'scale(0.16)',
        borderRadius: '999px',
      },
      {
        opacity: 0.88,
        offset: 0.72,
        transform:
          `translate3d(${translateX * 0.1}px, ${translateY * 0.1}px, 0) ` +
          'scale(0.92)',
        borderRadius: '1.45rem',
      },
      {
        opacity: 1,
        transform: 'translate3d(0, 0, 0) scale(1)',
        borderRadius: '1.15rem',
      },
    ]
  }, [origin])

  const getCloseFrames = useCallback(() => {
    const panel = content.current

    if (!panel || !origin) {
      return [
        {
          opacity: 1,
          transform: 'translate3d(0, 0, 0) scale(1)',
          borderRadius: '1.15rem',
        },
        {
          opacity: 0,
          transform: 'translate3d(0, 12px, 0) scale(0.92)',
          borderRadius: '999px',
        },
      ]
    }

    const bounds = panel.getBoundingClientRect()
    const translateX = origin.x - (bounds.left + bounds.width / 2)
    const translateY = origin.y - (bounds.top + bounds.height / 2)

    return [
      {
        opacity: 1,
        transform: 'translate3d(0, 0, 0) scale(1)',
        borderRadius: '1.15rem',
      },
      {
        opacity: 0.88,
        offset: 0.28,
        transform:
          `translate3d(${translateX * 0.1}px, ${translateY * 0.1}px, 0) ` +
          'scale(0.92)',
        borderRadius: '1.45rem',
      },
      {
        opacity: 0.16,
        offset: 0.72,
        transform:
          `translate3d(${translateX}px, ${translateY}px, 0) ` +
          'scale(0.16)',
        borderRadius: '999px',
      },
      {
        opacity: 0,
        transform: `translate3d(${translateX}px, ${translateY}px, 0) scale(0.12)`,
        borderRadius: '999px',
      },
    ]
  }, [origin])

  const requestClose = useCallback(async () => {
    const element = dialog.current
    const panel = content.current

    if (!element || !panel || closing.current) return

    closing.current = true

    openAnimation.current?.cancel()
    closeAnimation.current?.cancel()

    if (reduceMotion()) {
      element.close()
      return
    }

    element.classList.add('is-closing')

    closeAnimation.current = panel.animate(getCloseFrames(), {
      duration: window.matchMedia('(max-width: 639px)').matches ? 300 : 380,
      easing: 'cubic-bezier(.7, 0, .84, 0)',
      fill: 'forwards',
    })

    try {
      await closeAnimation.current.finished
    } catch {
      // Closing still continues if the animation is cancelled.
    }

    if (element.open) element.close()
  }, [getCloseFrames])

  useEffect(() => {
    const element = dialog.current
    const panel = content.current

    if (!element || !panel) return undefined

    if (!element.open) element.showModal()

    closing.current = false

    if (!reduceMotion()) {
      panel.style.transformOrigin = 'center center'
      panel.style.willChange = 'transform, opacity, border-radius'

      openAnimation.current = panel.animate(getOpenMorphFrames(), {
        duration: window.matchMedia('(max-width: 639px)').matches ? 400 : 520,
        easing: 'cubic-bezier(.16, 1, .3, 1)',
        fill: 'both',
      })
    }

    return () => {
      openAnimation.current?.cancel()
      closeAnimation.current?.cancel()
    }
  }, [getOpenMorphFrames])

  return (
    <dialog
      className={'menu-dialog morph-dialog ' + className}
      aria-labelledby={titleId}
      ref={dialog}
      onCancel={(event) => {
        event.preventDefault()
        requestClose()
      }}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          requestClose()
        }
      }}
    >
      <div className="dialog-content" ref={content}>
        <button
          type="button"
          className="dialog-close"
          autoFocus
          aria-label={closeLabel}
          onClick={requestClose}
        >
          <X size={22} aria-hidden="true" />
        </button>

        {children}
      </div>
    </dialog>
  )
}
