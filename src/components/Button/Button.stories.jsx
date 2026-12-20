import { Button } from './Button'
export default { title: 'Button', component: Button }
export const Default = { args: { children: 'Button' } }
export const Primary = { args: { children: 'Save', variant: 'primary' } }
export const Danger = { args: { children: 'Delete', variant: 'danger' } }
export const Disabled = { args: { children: 'Button', disabled: true } }
