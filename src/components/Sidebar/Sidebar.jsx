/** The left navigation: a logo bar, a scrolling list of rows, a footer row. */
export function Sidebar({ children, foot }) {
  return (
    <nav className="sidebar" aria-label="Main">
      <div className="logo-bar"><span className="logo">Alchemy2</span></div>
      <div className="side-scroll">{children}</div>
      {foot && <div className="side-foot">{foot}</div>}
    </nav>
  )
}
export const SideGroup = ({ children }) => <div className="group">{children}</div>
