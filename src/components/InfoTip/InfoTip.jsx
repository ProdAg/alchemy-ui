/** A small (i) button that shows an explanation on hover or focus. */
export function InfoTip({ icon, children }) {
  return <span className="info"><button type="button" className="info-btn" aria-label="About this field">{icon}</button><span className="info-text" role="tooltip">{children}</span></span>
}
