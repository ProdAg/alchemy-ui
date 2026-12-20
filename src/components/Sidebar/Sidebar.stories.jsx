import { Sidebar } from './Sidebar'
import { Row } from '../Row/Row'
import { Badge } from '../Badge/Badge'
import { SideGroup } from './Sidebar'
import { Shapes, Type, Images, Boxes, TriangleAlert, Settings, MessageSquare } from 'lucide-react'
export default { title: 'Sidebar', component: Sidebar }

export const Default = { render: () => (
  <div style={{ height: 460, display: 'flex' }}>
    <Sidebar foot={<Row icon={<Settings size={16} />}>Settings</Row>}>
      <Row current icon={<Shapes size={16} />}>Tokens</Row>
      <Row icon={<Type size={16} />}>Type</Row>
      <Row icon={<Images size={16} />}>Icons</Row>
      <Row icon={<Boxes size={16} />}>Components</Row>
      <hr className="menu-divider" />
      <Row icon={<TriangleAlert size={16} />} badge={<Badge>3</Badge>}>Problems</Row>
      <SideGroup>Chats</SideGroup>
      <Row icon={<MessageSquare size={15} />}>Rename the primary token</Row>
    </Sidebar>
  </div>) }
Default.parameters = { layout: 'fullscreen' }
