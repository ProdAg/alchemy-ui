import { Modal } from './Modal'
import { Setting } from './Modal'
import { Row } from '../Row/Row'
import { Select } from '../Select/Select'
import { Button } from '../Button/Button'
import { X } from 'lucide-react'
export default { title: 'Modal', component: Modal }

export const Settings = { render: () => (
  <Modal title="Settings" closeIcon={<X size={16} />} nav={<><Row current>Chat</Row><Row>Systems</Row></>}>
    <Setting label="Chat model" hint="Uses your Claude Code sign-in."><Select><option>Sonnet</option><option>Opus</option></Select></Setting>
    <Setting label="Chat history" hint="3 saved in this browser."><Button>Delete all</Button></Setting>
  </Modal>) }
export const WithFooter = { render: () => (
  <Modal title="GitHub repository" width={520} closeIcon={<X size={16} />} foot={<><Button>Cancel</Button><Button variant="primary">Save</Button></>}>
    <label className="import-field">Repository link<input placeholder="https://github.com/owner/name" /></label>
    <p className="hint">Commit and push sends this system here.</p>
  </Modal>) }
