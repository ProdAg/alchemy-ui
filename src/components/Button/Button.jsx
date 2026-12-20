import './Button.css'
/** A text button. `variant`: default, primary (dark, the main action), danger (destructive). `icon` shows an icon before the label. */
export function Button({ variant = 'default', icon, disabled = false, children, ...rest }) {
  return <button className={`button${variant === 'default' ? '' : ' ' + variant}${icon ? ' with-icon' : ''}`} disabled={disabled} {...rest}>{icon}{children}</button>
}
