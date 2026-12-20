/** The right-hand drawer: details of the selected token, style or component. */
export function Detail({ prefix, title, closeIcon, children }) {
  return (
    <section className="detail" aria-label={title ?? prefix} style={{ position: 'relative', inset: 'auto', width: 380, minHeight: 320, border: '1px solid var(--line)' }}>
      <div className="detail-head"><span className="prefix">{prefix}</span><button type="button" className="icon-btn" aria-label="Close details">{closeIcon}</button></div>
      {children}
    </section>
  )
}
export const Hint = ({ children }) => <span className="hint">{children}</span>
