/** A collapsible group of tokens. */
export function TokenSet({ name, open = true, nested = false, children }) {
  return (
    <details className={nested ? 'set nested' : 'set'} open={open}>
      <summary className="set-head"><span className="group-name plain">{name}</span></summary>
      <div className="set-body"><div className="rows">{children}</div></div>
    </details>
  )
}
