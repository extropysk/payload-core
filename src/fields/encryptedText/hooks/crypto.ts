import type { FieldHook } from 'payload'
import { decrypt, encrypt } from '../../../utils/index.js'

export const decryptField =
  (aesKey: string): FieldHook =>
  ({ value }) => {
    try {
      if (typeof value === 'string') {
        return decrypt(value, aesKey)
      }
    } catch (e) {}
  }

export const encryptField =
  (aesKey: string): FieldHook =>
  ({ value }) => {
    if (typeof value === 'string') {
      return encrypt(value, aesKey)
    }
  }
