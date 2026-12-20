import { Tier } from './Tier'
import { TokenSet } from '../TokenSet/TokenSet'
import { Token } from '../Token/Token'
export default { title: 'Tier', component: Tier }

export const Default = { render: () => <Tier name="Colour" count={2}><TokenSet name="Text"><Token name="text" value="#0d0d0d" swatch="#0d0d0d" /><Token name="text-2" value="#5c5c5c" swatch="#5c5c5c" /></TokenSet></Tier> }
