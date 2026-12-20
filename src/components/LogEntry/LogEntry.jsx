/** One line in the change log. */
export function LogEntry({ text, time, current = false, from, to, onRestore }) {
  return (
    <li><div className="log-head"><span className="log-text">{text}{current && <span className="badge info">now</span>}</span><time>{time}</time></div>
      {!current && onRestore && <button type="button" className="link-quiet" onClick={onRestore}>Restore to here</button>}
      {to !== undefined && <div className="log-change">{from || '—'} → {to}</div>}</li>
  )
}
