/** The chat input: a growing text box with a send button, and a line under it for the context and model. */
export function Composer({ value, onChange, sendIcon, context, children, ...rest }) {
  return (
    <form className="composer" onSubmit={(e) => e.preventDefault()}>
      <div className="input-box">
        <textarea rows={1} value={value} onChange={onChange} placeholder="Ask about this system" aria-label="Message" {...rest} />
        <button type="submit" className="send" disabled={!value} aria-label="Send">{sendIcon}</button>
      </div>
      <div className="under"><span className="context">{context}</span>{children}</div>
    </form>
  )
}
