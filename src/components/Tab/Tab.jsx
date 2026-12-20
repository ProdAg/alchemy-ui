/** A rounded tab-style button, as in the chat header and the preview toolbar. */
export function Tab({ current = false, icon, children, ...rest }) {
  return <button type="button" className="tab" aria-current={current || undefined} {...rest}>{icon}{children}</button>
}
