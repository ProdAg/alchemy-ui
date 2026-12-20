/** One line in a menu or sidebar. `current` marks the selected one; `badge` sits at the right. */
export function Row({ current = false, icon, badge, children, ...rest }) {
  return <button className="row view-row" aria-current={current || undefined} {...rest}>{icon}<span className="label">{children}</span>{badge}</button>
}
