import { ChatMessage } from './ChatMessage'
import { Step, Working, Suggestion } from './ChatMessage'
import { Search } from 'lucide-react'
export default { title: 'ChatMessage', component: ChatMessage }

export const User = { args: { user: true, children: 'Which tokens use the primary colour?' } }
export const Reply = { render: () => <ChatMessage><Step icon={<Search size={14} />}>Searched tokens for primary</Step><p>Three tokens use it: button, link and focus ring.</p><Working /></ChatMessage> }
export const Suggestions = { render: () => <div style={{ display: 'grid', gap: 8 }}><Suggestion>What are the problems in this system?</Suggestion><Suggestion>Rename a token</Suggestion></div> }
