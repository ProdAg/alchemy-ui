import { Swatch } from '../Swatch/Swatch'
/** One token in the list. It lays out on the three columns of a surrounding `.rows` grid (name, swatch, value), so place it inside one (TokenSet does). Shows name, value, and badges. `linked` shows the value it resolves to. */
export function Token({ name, value, swatch, resolved, selected = false, badges, onSelect }) {
  return (
    <div className="token" aria-current={selected}>
      <button type="button" className="token-open" onClick={onSelect}>
        <span className="name">{name}</span>
        {swatch ? <Swatch value={swatch} /> : <span />}
        <span className={`value${resolved ? ' ref' : ''}`}><span className="text">{value}</span>{resolved && <span className="resolved">{resolved}</span>}<span className="end">{badges}</span></span>
      </button>
    </div>
  )
}
