import { AppHeader } from './AppHeader'
import { Switcher } from '../Switcher/Switcher'
import { IconButton } from '../IconButton/IconButton'
import { Button } from '../Button/Button'
import { PanelToggle } from '../PanelToggle/PanelToggle'
import { Undo2, Redo2, Ellipsis, GitCommitHorizontal, ChevronDown } from 'lucide-react'
export default { title: 'AppHeader', component: AppHeader }

export const Default = { render: () => (
  <AppHeader>
    <span className="logo">Alchemy2</span>
    <PanelToggle side="left" open />
    <Switcher name="Alchemy UI" icon={<ChevronDown size={14} />} />
    <div className="history-btns"><IconButton label="Undo"><Undo2 size={16} /></IconButton><IconButton label="Redo" disabled><Redo2 size={16} /></IconButton></div>
    <button type="button" className="push-btn"><GitCommitHorizontal size={15} />Commit and push</button>
    <IconButton label="More options"><Ellipsis size={16} /></IconButton>
    <PanelToggle side="right" open />
  </AppHeader>) }
Default.parameters = { layout: 'fullscreen' }
