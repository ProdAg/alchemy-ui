/** A problem found in the system, with an ask-chat button that appears on hover. */
export function Problem({ children, askIcon, chips, onAsk }) {
  return (
    <li className="has-ask">
      <button type="button" className="icon-btn note-ask" aria-label="Ask chat to solve this problem" onClick={onAsk}>{askIcon}</button>
      <p>{children}</p>{chips && <div className="chips">{chips}</div>}
    </li>
  )
}
