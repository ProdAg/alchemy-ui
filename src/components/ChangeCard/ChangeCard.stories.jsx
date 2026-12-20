import { ChangeCard } from './ChangeCard'

export default { title: 'ChangeCard', component: ChangeCard }

export const Default = { args: { title: '2 proposed changes to Alchemy UI', applyLabel: 'Apply 2 changes', items: [{ target: '--primary', kind: 'change the value', from: '#0d0d0d', to: '#1a1a1a', note: 'Affects 4 other tokens' }, { target: '--r-2', kind: 'change the value', from: '8px', to: '10px', note: 'No other tokens affected' }] } }
