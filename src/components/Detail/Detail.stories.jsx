import { Detail } from './Detail'
import { Hint } from './Detail'
import { Swatch } from '../Swatch/Swatch'
import { X } from 'lucide-react'
export default { title: 'Detail', component: Detail }

export const Token = { render: () => (
  <Detail prefix="Colour" closeIcon={<X size={15} />}>
    <div className="name-edit"><p className="name-label">Name</p><b>primary</b></div>
    <span className="value-field has-swatch"><Swatch value="#0d0d0d" /><code>#0d0d0d</code></span>
    <Hint>Used by 4 components.</Hint>
  </Detail>) }
