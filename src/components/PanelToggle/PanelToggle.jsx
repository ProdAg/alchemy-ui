/** Shows or hides the chat (left) or the side panel (right). */
export function PanelToggle({ side = 'left', open = true, icon, onClick }) {
  const name = side === 'left' ? 'chat' : 'panel'
  return <button type="button" className="icon-btn panel-toggle in-header" onClick={onClick} aria-expanded={open} aria-label={`${open ? 'Hide' : 'Show'} ${name}`}><span className="wide-only">{icon ?? (side === 'left' ? '◧' : '◨')}</span></button>
}
