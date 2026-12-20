/** A token name that is a link: in chat, notes and logs. */
export const TokenLink = ({ children, ...rest }) => <button type="button" className="token-link" {...rest}>{children}</button>
export const Chips = ({ children }) => <div className="chips">{children}</div>
