import { Composer } from './Composer'
import { ArrowUp } from 'lucide-react'
export default { title: 'Composer', component: Composer }

export const Empty = { args: { value: '', sendIcon: <ArrowUp size={16} />, context: 'Alchemy UI' } }
export const Filled = { args: { value: 'Rename the primary token', sendIcon: <ArrowUp size={16} />, context: 'Alchemy UI · --primary' } }
