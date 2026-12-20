/** The Create / Import page: a title, a short form, and Cancel and Create at the bottom. */
export function ImportScreen({ title = 'Create a system', error, busy = false, folderIcon }) {
  return (
    <main className="import-page" aria-label={title}>
      <div className="import-body"><div className="import-column">
        <div className="import-title"><h2>{title}</h2></div>
        <form className="import-form" onSubmit={(e) => e.preventDefault()} noValidate>
          <p>Makes a folder with a CSS file and its own git history. Add tokens here; commit and push when you are ready.</p>
          <label className="import-field">System name<input defaultValue="Alchemy UI" aria-invalid={error ? true : undefined} />{error && <p className="field-error" role="alert">{error}</p>}</label>
          <div className="import-field">Save to<div className="import-link"><button type="button" className="button with-icon">{folderIcon} Choose a folder…</button></div></div>
          {busy && <p className="working" role="status">Creating the system…</p>}
          <div className="import-actions"><button type="button" className="button">Cancel</button><button type="submit" className="button primary" disabled={busy}>{busy ? 'Creating…' : 'Create system'}</button></div>
        </form>
      </div></div>
    </main>
  )
}
