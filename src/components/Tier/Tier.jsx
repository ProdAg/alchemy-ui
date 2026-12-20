/** A section of the token board with its name and a count. */
export function Tier({ name, count, children }) {
  return (
    <section className="tier" aria-label={name}>
      <div className="tier-head"><h2><span className="tier-title">{name}<span className="badge">{count}</span></span></h2></div>
      <div className="columns"><div className="column">{children}</div></div>
    </section>
  )
}
