import { CodeCard } from './CodeCard'

export default { title: 'CodeCard', component: CodeCard }

export const Default = { args: { title: '1 proposed code change in 1 file', file: 'src/components/Button/Button.css', removed: ['.button { padding: 6px 12px; }'], added: ['.button { padding: 8px 14px; }'], onInspect: () => {} } }
