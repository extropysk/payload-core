import type { Field } from 'payload'
import { populateId } from './hooks/populateId.js'

export const idField = (): Field => ({
  name: 'id',
  type: 'text',
  admin: { hidden: true },
  hooks: {
    beforeChange: [populateId],
  },
})
