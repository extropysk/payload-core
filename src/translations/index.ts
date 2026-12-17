import { en } from './en.js'
import { sk } from './sk.js'

export const translations = {
  en,
  sk,
}

export type Lng = keyof typeof translations

export const DEFAULT_LNG: Lng = 'en'

const get = (object: unknown, path: string[]): unknown =>
  path.reduce<unknown>(
    (value, key) =>
      value && typeof value === 'object' ? (value as Record<string, unknown>)[key] : undefined,
    object,
  )

/** Returns the label of `key` (for example `fields:email.label`) in every language. */
export const translate = (key: string) => {
  const languages = Object.keys(translations) as Lng[]

  const path = key.replace(':', '.').split('.')
  return languages.reduce((acc, lng) => {
    const value = get(translations[lng], path)
    acc[lng] = typeof value === 'string' ? value : key
    return acc
  }, {} as Record<string, string>)
}

export const DATE_FORMATS = {
  dayAndTime: {
    cz: 'dd.MM.yyyy HH:mm',
    en: 'MM/dd/yyyy HH:mm',
    sk: 'dd.MM.yyyy HH:mm',
  },
  dayOnly: {
    cz: 'dd. MM. yyyy',
    en: 'MMM dd, yyyy',
    sk: 'dd. MM. yyyy',
  },
  timeOnly: {
    cz: 'HH:mm',
    en: 'HH:mm',
    sk: 'HH:mm',
  },
  default: {
    cz: 'dd.MM.yyyy HH:mm',
    en: 'MM/dd/yyyy HH:mm',
    sk: 'dd.MM.yyyy HH:mm',
  },
  monthOnly: {
    cz: 'MMM',
    en: 'MMM',
    sk: 'MMM',
  },
} as const

export type PickerAppearance = Exclude<keyof typeof DATE_FORMATS, 'default'>
