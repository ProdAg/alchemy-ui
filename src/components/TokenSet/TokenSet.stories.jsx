import { TokenSet } from './TokenSet'
import { Token } from '../Token/Token'
export default { title: 'TokenSet', component: TokenSet }

export const Default = { render: () => <TokenSet name="Surface"><Token name="bg" value="#ffffff" swatch="#ffffff" /><Token name="bg-sidebar" value="#fafafa" swatch="#fafafa" /></TokenSet> }
