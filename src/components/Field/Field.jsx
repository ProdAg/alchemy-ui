import './Field.css'
/** A single-line text field with an optional `icon` before it and an `error` message below. */
export function Field({ icon, error, ...rest }) {
  return (<div><label className="field">{icon}<input aria-invalid={error ? true : undefined} {...rest} /></label>{error && <p className="field-error" role="alert">{error}</p>}</div>)
}
