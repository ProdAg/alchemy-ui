import './Toast.css'
/** A dark message at the bottom of the screen. */
export function Toast({ children, onClose }) {
  return <div className="toast" role="status"><div className="toast-text">{children}</div>{onClose && <button aria-label="Close" onClick={onClose}>×</button>}</div>
}
