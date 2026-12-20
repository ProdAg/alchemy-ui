import './Row.css'
/** One line in a menu or sidebar. `current` marks the selected one. */
export function Row({ current = false, icon, children, ...rest }) {
  return <button className="row" aria-current={current || undefined} {...rest}>{icon}<span className="label">{children}</span></button>
}
