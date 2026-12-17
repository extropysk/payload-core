import type { Field, FieldBase } from 'payload'
import { translate } from '../../translations/index.js'
import { Label } from '../../types.js'

interface Options {
  label?: Label
  access?: FieldBase['access']
  required?: boolean
}

export const emailField = ({ required, access, label }: Options = {}): Field => ({
  name: 'email',
  type: 'text',
  label: label ?? translate('fields:email.label'),
  required,
  access,
})
