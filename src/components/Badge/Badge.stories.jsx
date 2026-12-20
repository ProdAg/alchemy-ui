import { Badge } from './Badge'
export default { title: 'Badge', component: Badge }
export const Neutral = { args: { children: '12' } }
export const Info = { args: { children: 'New', tone: 'info' } }
export const Warn = { args: { children: 'Check', tone: 'warn' } }
export const Danger = { args: { children: 'Error', tone: 'danger' } }
