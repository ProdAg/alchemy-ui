import { Menu } from './Menu'
import { MenuDivider, MenuRow } from './Menu'
import { Check, FilePlus, Download, Trash2 } from 'lucide-react'
export default { title: 'Menu', component: Menu }

export const SystemMenu = { render: () => (
  <Menu title="Design system">
    <MenuRow current hint="Imported from GitHub">Alchemy UI<Check size={15} /></MenuRow>
    <MenuRow hint="Created here">Test system</MenuRow>
    <MenuDivider />
    <MenuRow icon={<FilePlus size={15} />}>Create a system…</MenuRow>
    <MenuRow icon={<Download size={15} />}>Import a system…</MenuRow>
    <MenuDivider />
    <MenuRow danger icon={<Trash2 size={15} />}>Delete system…</MenuRow>
  </Menu>) }
