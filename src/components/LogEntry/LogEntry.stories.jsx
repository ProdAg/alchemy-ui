import { LogEntry } from './LogEntry'

export default { title: 'LogEntry', component: LogEntry }

export const Default = { render: () => <ul className="list log-list"><LogEntry text="Changed --primary" time="2 min ago" from="#0d0d0d" to="#1a1a1a" current /><LogEntry text="Added --focus" time="1 h ago" onRestore={() => {}} /></ul> }
