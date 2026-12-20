/** Changes the chat proposes, for the person to tick and apply. Nothing is saved until Apply. */
export function ChangeCard({ title, items = [], onApply, onDismiss, applyLabel = 'Apply' }) {
  return (
    <section className="change-card" aria-label={title}>
      <p className="change-title"><strong>{title}</strong></p>
      <ul>{items.map((c, i) => (
        <li key={i}><label><input type="checkbox" defaultChecked /><span><code>{c.target}</code> <span className="change-kind">{c.kind}</span>
          {c.from && <span className="change-to"><code>{c.from}</code> → <code>{c.to}</code></span>}
          {c.note && <span className="change-note">{c.note}</span>}</span></label></li>))}</ul>
      <div className="change-actions"><button type="button" className="button" onClick={onDismiss}>Dismiss</button><button type="button" className="button primary" onClick={onApply}>{applyLabel}</button></div>
    </section>
  )
}
