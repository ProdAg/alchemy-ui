import './Card.css'
/** A bordered box that groups related content. */
export function Card({ children }) {
  return <div className="card">{children}</div>
}
