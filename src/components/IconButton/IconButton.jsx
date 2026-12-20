import './IconButton.css'
/** A square button holding one icon. `label` is required: it names the button for screen readers. */
export function IconButton({ label, children, ...rest }) {
  return <button className="icon-btn" aria-label={label} {...rest}>{children}</button>
}
