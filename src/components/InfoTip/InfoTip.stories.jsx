import { InfoTip } from './InfoTip'
import { Info } from 'lucide-react'
export default { title: 'InfoTip', component: InfoTip }

export const Default = { args: { icon: <Info size={13} />, children: 'A token name must be unique in its group.' }, decorators: [(S) => <div style={{ padding: '40px 120px' }}><S /></div>] }
