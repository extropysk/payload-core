import { describe, expect, it } from 'vitest'
import { translate } from './index.js'

describe('translate', () => {
  it('returns the label in every language', () => {
    expect(translate('fields:email.label')).toEqual({ en: 'Email', sk: 'Email' })
  })

  it('falls back to the key when the label is missing', () => {
    expect(translate('fields:missing.label')).toEqual({
      en: 'fields:missing.label',
      sk: 'fields:missing.label',
    })
  })
})
