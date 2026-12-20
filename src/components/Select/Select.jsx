import './Select.css'
/** A drop-down list. Pass `<option>` elements as children. */
export function Select({ children, ...rest }) {
  return <select className="select" {...rest}>{children}</select>
}
