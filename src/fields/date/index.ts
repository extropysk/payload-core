import type { DateField, Field, FieldHook, Validate } from 'payload'

import type { Label } from '../../types.js'
import type { DateClientProps } from './ui/shared.js'

interface Options {
  admin?: DateField['admin']
  defaultValue?: string
  hooks?: {
    afterChange?: FieldHook[]
    afterRead?: FieldHook[]
    beforeChange?: FieldHook[]
    beforeValidate?: FieldHook[]
  }
  label?: Label
  name: string
  required?: boolean
  tz?: 'UTC'
  validate?: Validate
}

export const dateField = ({
  name,
  admin = {},
  defaultValue,
  hooks,
  label,
  required,
  validate,
  tz,
}: Options): Field => {
  const pickerAppearance = admin.date?.pickerAppearance
  const clientProps: DateClientProps = {
    pickerAppearance: pickerAppearance === 'default' ? 'dayAndTime' : pickerAppearance,
    tz,
  }

  return {
    name,
    type: 'date',
    custom: {
      tz,
    },
    admin: {
      ...admin,
      components: {
        ...admin.components,
        Cell: {
          path: '@extropysk/payload-core/client#DatePickerCell',
          clientProps,
        },
        Field: {
          path: '@extropysk/payload-core/client#DatePickerField',
          clientProps,
        },
      },
    },
    defaultValue,
    hooks,
    label,
    required,
    validate: validate as DateField['validate'],
  }
}
