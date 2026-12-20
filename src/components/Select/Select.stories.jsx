import { Select } from './Select'
export default { title: 'Select', component: Select }
export const Default = { args: { children: [<option key="a">One</option>, <option key="b">Two</option>] } }
export const Disabled = { args: { disabled: true, children: <option>One</option> } }
