import { Switcher } from './Switcher'
import { ChevronDown } from 'lucide-react'
export default { title: 'Switcher', component: Switcher }

export const Default = { args: { name: 'Alchemy UI', icon: <ChevronDown size={14} /> } }
export const Open = { args: { name: 'Alchemy UI', icon: <ChevronDown size={14} />, open: true } }
