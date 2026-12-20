/** One message in the chat. `user` messages sit in a grey bubble; replies are plain text. */
export function ChatMessage({ user = false, children }) {
  return user ? <div className="msg user"><p>{children}</p></div> : <div className="msg">{children}</div>
}
/** A small line saying what chat did, with an icon. */
export const Step = ({ icon, children }) => <div className="step">{icon}<span>{children}</span></div>
export const Working = ({ children = 'Working…' }) => <div className="working">{children}</div>
export const Suggestion = ({ children, ...rest }) => <button type="button" className="suggestion" {...rest}>{children}</button>
