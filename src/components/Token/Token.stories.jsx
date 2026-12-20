import { Token } from './Token'
import { Badge } from '../Badge/Badge'
export default { title: 'Token', component: Token, decorators: [(Story) => <div className="rows" style={{ paddingLeft: 0 }}><Story /></div>] }

export const Colour = { args: { name: 'primary', value: '#0d0d0d', swatch: '#0d0d0d' } }
export const Linked = { args: { name: 'link-hover', value: '{link}', resolved: '#094ca7', swatch: '#094ca7' } }
export const Selected = { args: { name: 'primary', value: '#0d0d0d', swatch: '#0d0d0d', selected: true } }
export const WithBadge = { args: { name: 'text-3', value: '#737373', swatch: '#737373', badges: <Badge tone="warn">low</Badge> } }
