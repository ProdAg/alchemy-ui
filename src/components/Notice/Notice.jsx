import './Notice.css'
/** A warm banner for something the person should read before going on. */
export function Notice({ children }) {
  return <p className="notice" role="status">{children}</p>
}
