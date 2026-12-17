import {
  DATE_FORMATS,
  DEFAULT_LNG,
  type Lng,
  type PickerAppearance,
} from '../../../translations/index.js'

export type DateTz = 'UTC'

export type DateClientProps = {
  pickerAppearance?: PickerAppearance
  tz?: DateTz
}

/** The display format of a picker appearance in a UI language, English when unknown. */
export const getDateFormat = (appearance: PickerAppearance | undefined, lng: string): string => {
  const formats = DATE_FORMATS[appearance ?? 'dayOnly'] as Record<string, string>
  return formats[lng] ?? formats[DEFAULT_LNG as Lng]
}

/**
 * A stored UTC date shown as the same wall-clock time in the browser time zone, so that a
 * date saved as 2024-05-01T00:00:00Z shows as May 1 everywhere.
 */
export const fromUtc = (value: string): Date => {
  const utcDate = new Date(value)
  return new Date(utcDate.getTime() + utcDate.getTimezoneOffset() * 60 * 1000)
}
