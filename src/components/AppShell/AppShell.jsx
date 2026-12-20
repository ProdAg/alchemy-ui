/** The whole app: header on top, then sidebar, chat and panel side by side. Pass each region as a prop. */
export function AppShell({ header, sidebar, chat, panel, height = 560 }) {
  return (
    <div className="app" style={{ height }}>
      {header}
      <div className="main"><div className="shell">{sidebar}{chat}{panel}</div></div>
    </div>
  )
}
