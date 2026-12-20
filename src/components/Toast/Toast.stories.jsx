import { Toast } from './Toast'
export default { title: 'Toast', component: Toast }
export const Default = { args: { children: 'Saved.' } }
export const Closable = { args: { children: 'Saved.', onClose: () => {} } }
