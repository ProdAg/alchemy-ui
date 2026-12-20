import { ImportScreen } from './ImportScreen'
import { FolderOpen } from 'lucide-react'
export default { title: 'ImportScreen', component: ImportScreen }

export const Default = { args: { folderIcon: <FolderOpen size={14} /> }, parameters: { layout: 'fullscreen' } }
export const WithError = { args: { folderIcon: <FolderOpen size={14} />, error: 'Enter a name.' }, parameters: { layout: 'fullscreen' } }
export const Busy = { args: { folderIcon: <FolderOpen size={14} />, busy: true }, parameters: { layout: 'fullscreen' } }
