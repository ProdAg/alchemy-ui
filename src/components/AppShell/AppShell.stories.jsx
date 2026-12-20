import { AppShell } from './AppShell'
import { AppHeader } from '../AppHeader/AppHeader'
import { Sidebar } from '../Sidebar/Sidebar'
import { Row } from '../Row/Row'
import { Switcher } from '../Switcher/Switcher'
import { ChatMessage } from '../ChatMessage/ChatMessage'
import { Composer } from '../Composer/Composer'
import { Tier } from '../Tier/Tier'
import { TokenSet } from '../TokenSet/TokenSet'
import { Token } from '../Token/Token'
import { ChevronDown, Shapes, Type, ArrowUp } from 'lucide-react'
export default { title: 'AppShell', component: AppShell }

export const Default = { parameters: { layout: 'fullscreen' }, render: () => (
  <AppShell
    header={<AppHeader><Switcher name="Alchemy UI" icon={<ChevronDown size={14} />} /></AppHeader>}
    sidebar={<Sidebar><Row current icon={<Shapes size={16} />}>Tokens</Row><Row icon={<Type size={16} />}>Type</Row></Sidebar>}
    chat={<main className="chat"><header className="bar"><h1 className="chat-title">Primary colour</h1></header><div className="messages"><ChatMessage user>Which tokens use the primary colour?</ChatMessage><ChatMessage><p>Three tokens use it.</p></ChatMessage></div><Composer value="" sendIcon={<ArrowUp size={16} />} context="Alchemy UI" /></main>}
    panel={<section className="panel"><Tier name="Colour" count={2}><TokenSet name="Text"><Token name="text" value="#0d0d0d" swatch="#0d0d0d" /><Token name="text-2" value="#5c5c5c" swatch="#5c5c5c" /></TokenSet></Tier></section>}
  />) }
