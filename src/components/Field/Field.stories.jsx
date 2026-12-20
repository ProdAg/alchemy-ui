import { Field } from './Field'
export default { title: 'Field', component: Field }
export const Default = { args: { placeholder: 'Search' } }
export const WithError = { args: { defaultValue: 'x', error: 'Enter a name.' } }
export const Disabled = { args: { placeholder: 'Search', disabled: true } }
