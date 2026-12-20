/** The system name with a chevron; opens the system menu. */
export function Switcher({ name, icon, open = false, ...rest }) {
  return <button type="button" className="switcher" aria-expanded={open} {...rest}><span className="switcher-name">{name}</span>{icon}</button>
}
