/** A proposed change to component code: the lines out and in. */
export function CodeCard({ title, file, removed, added, onInspect, onApply, onDismiss }) {
  return (
    <section className="change-card code-card" aria-label={title}>
      <p className="change-title"><strong>{title}</strong></p>
      <div className="code-edit">
        <code className="code-file">{file}</code>
        {onInspect && <button type="button" className="token-link" onClick={onInspect}>Show in component</button>}
        <pre className="diff"><code>{removed.map((l, n) => <span className="del" key={'d' + n}>{`- ${l}\n`}</span>)}{added.map((l, n) => <span className="add" key={'a' + n}>{`+ ${l}\n`}</span>)}</code></pre>
      </div>
      <p className="change-note">Not checked by a build. Check it in the Storybook preview; Undo reverts it.</p>
      <div className="change-actions"><button type="button" className="button" onClick={onDismiss}>Dismiss</button><button type="button" className="button primary" onClick={onApply}>Apply</button></div>
    </section>
  )
}
