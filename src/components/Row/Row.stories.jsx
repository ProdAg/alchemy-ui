import { Row } from './Row'
import { Badge } from '../Badge/Badge'
export default { title: 'Row', component: Row }
export const Default = { args: { children: 'Tokens' } }
export const Current = { args: { children: 'Tokens', current: true } }
export const WithBadge = { args: { children: 'Problems', badge: <Badge>3</Badge> } }
