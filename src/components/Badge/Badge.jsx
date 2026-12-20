import './Badge.css'
/** A small pill for a count or status. `tone`: neutral, info, warn, danger. */
export function Badge({ tone = 'neutral', children }) {
  return <span className={`badge${tone === 'neutral' ? '' : ' ' + tone}`}>{children}</span>
}
