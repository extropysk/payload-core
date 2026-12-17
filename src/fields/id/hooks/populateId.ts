import type { FieldHook } from 'payload'
import { createId } from '../../../utils/index.js'

export const populateId: FieldHook = async ({ operation, value, data }) => {
  if (operation === 'create') {
    if (value && data?.createdAt) return value
    return createId()
  }

  return value
}
