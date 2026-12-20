import { TokenLink } from './TokenLink'
import { Chips } from './TokenLink'
export default { title: 'TokenLink', component: TokenLink }

export const Default = { args: { children: 'primary' } }
export const InChips = { render: () => <Chips><TokenLink>primary</TokenLink><TokenLink>link</TokenLink><TokenLink>focus</TokenLink></Chips> }
