import { BackChip } from './BackChip'
import { Undo2, X } from 'lucide-react'
export default { title: 'BackChip', component: BackChip }

export const Default = { args: { backIcon: <Undo2 size={16} />, closeIcon: <X size={16} /> }, parameters: { layout: 'centered' }, decorators: [(S) => <div style={{ position: 'relative', height: 80, width: 200 }}><S /></div>] }
