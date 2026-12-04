import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

export function Modal({ className = '', titleId, closeLabel, onClose, children }) {
  const dialog = useRef(null)

  useEffect(() => {
    const element = dialog.current
    if (!element.open) element.showModal()
  }, [])

  return (
    <dialog className={'menu-dialog ' + className} aria-labelledby={titleId} ref={dialog}
      onClose={onClose} onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close()
      }}>
      <div className="dialog-content">
        <button type="button" className="dialog-close" autoFocus aria-label={closeLabel}
          onClick={() => dialog.current.close()}>
          <X size={22} aria-hidden="true" />
        </button>
        {children}
      </div>
    </dialog>
  )
}
