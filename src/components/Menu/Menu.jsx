/** A pop-up list of rows. `floating` pins it under the header, as the app does; leave it off to place it yourself. */
export function Menu({ title, floating = false, children }) {
  return <div className="menu" style={floating ? undefined : { position: 'static', inset: 'auto', width: 280 }}>{title && <div className="menu-title">{title}</div>}{children}</div>
}
export const MenuDivider = () => <hr className="menu-divider" />
export function MenuRow({ icon, current, danger, hint, children, ...rest }) {
  return <button type="button" className={`row${danger ? ' danger-row' : ''}${hint ? ' system' : ''}`} aria-current={current || undefined} {...rest}>{icon}<span className="label">{children}{hint && <small>{hint}</small>}</span></button>
}
