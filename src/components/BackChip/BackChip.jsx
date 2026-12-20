/** A floating chip that returns to where the person was before a link moved them. */
export function BackChip({ backIcon, closeIcon, onBack, onDismiss }) {
  return (
    <div className="back-chip" role="group" aria-label="Return to where you were">
      <button type="button" className="back-go" onClick={onBack}>{backIcon}<span>Back</span></button>
      <button type="button" className="back-x" onClick={onDismiss} aria-label="Dismiss">{closeIcon}</button>
    </div>
  )
}
