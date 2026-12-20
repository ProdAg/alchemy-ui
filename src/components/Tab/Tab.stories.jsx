import { Tab } from './Tab'
import { Plus } from 'lucide-react'
export default { title: 'Tab', component: Tab }

export const Default = { args: { children: 'Controls' } }
export const Current = { args: { children: 'Controls', current: true } }
export const WithIcon = { args: { children: 'New chat', icon: <Plus size={15} /> } }
