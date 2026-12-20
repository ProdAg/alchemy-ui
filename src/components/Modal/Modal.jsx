/** A dialog with a header, optional left navigation, a main area and a footer of actions. Shown open for documentation; the app opens it with showModal(). */
export function Modal({ title, closeIcon, nav, children, foot, width }) {
  return (
    <dialog className="modal" open style={{ position: 'static', margin: 0, height: 'auto', width: width ?? 'min(820px, 100%)' }} aria-label={title}>
      <div className="modal-head"><h2>{title}</h2><button type="button" className="icon-btn" aria-label="Close">{closeIcon}</button></div>
      <div className="modal-cols">{nav && <nav className="modal-nav">{nav}</nav>}<div className="modal-main">{children}</div></div>
      {foot && <div className="modal-foot">{foot}</div>}
    </dialog>
  )
}
export const Setting = ({ label, hint, children }) => <div className="setting"><div>{label}{hint && <p>{hint}</p>}</div>{children}</div>
