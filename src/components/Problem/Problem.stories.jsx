import { Problem } from './Problem'
import { TokenLink } from '../TokenLink/TokenLink'
import { MessageSquarePlus } from 'lucide-react'
export default { title: 'Problem', component: Problem }

export const Default = { render: () => <ul className="list"><Problem askIcon={<MessageSquarePlus size={15} />} chips={<TokenLink>link-hover</TokenLink>}>link-hover points at a token that does not exist.</Problem></ul> }
