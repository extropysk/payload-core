'use client'

import type { DateFieldClientProps } from 'payload'

import {
  DatePicker,
  FieldDescription,
  FieldError,
  FieldLabel,
  useField,
  useTranslation,
} from '@payloadcms/ui'
import React, { useCallback, useMemo } from 'react'

import { toUtc } from '../../../utils/date.js'
import type { PickerAppearance } from '../../../translations/index.js'
import { type DateClientProps, fromUtc, getDateFormat } from './shared.js'

type DatePickerProps = React.ComponentProps<typeof DatePicker>
import './styles.css'

type Props = DateClientProps & DateFieldClientProps

/**
 * A date field that shows the date in the format of the UI language and, with `tz: 'UTC'`,
 * stores the picked wall-clock time as UTC.
 */
export const DatePickerField: React.FC<Props> = ({ field, path: pathFromProps, readOnly, tz }) => {
  const { admin, label, localized, required } = field
  const { i18n } = useTranslation()

  const { disabled, path, setValue, showError, value } = useField<string>({
    potentiallyStalePath: pathFromProps,
  })

  const isReadOnly = Boolean(readOnly || disabled || admin?.readOnly)
  // admin.date is a union keyed by pickerAppearance; read it as the props the picker takes
  const date = admin?.date as
    | (DatePickerProps & { pickerAppearance?: PickerAppearance | 'default' })
    | undefined
  const appearance = date?.pickerAppearance
  const displayFormat = getDateFormat(
    appearance === 'default' ? 'dayAndTime' : appearance,
    i18n.language,
  )

  const displayedValue = useMemo(() => {
    if (!value) return value
    return tz === 'UTC' ? fromUtc(value).toISOString() : value
  }, [tz, value])

  const onChange = useCallback(
    (incomingDate: Date | null) => {
      if (isReadOnly) return

      let next: null | string = null
      if (incomingDate) {
        next = tz === 'UTC' ? toUtc(incomingDate).toISOString() : incomingDate.toISOString()
      }

      setValue(next)
    },
    [isReadOnly, setValue, tz],
  )

  return (
    <div
      className={[
        'field-type',
        'date-time-field',
        'custom-date-picker',
        showError && 'date-time-field--has-error',
        isReadOnly && 'read-only',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <FieldLabel label={label} localized={localized} path={path} required={required} />
      <div className="field-type__wrap">
        <FieldError path={path} showError={showError} />
        <DatePicker
          {...date}
          displayFormat={displayFormat}
          onChange={onChange}
          placeholder={typeof admin?.placeholder === 'string' ? admin.placeholder : undefined}
          readOnly={isReadOnly}
          value={displayedValue ?? undefined}
        />
      </div>
      <FieldDescription description={admin?.description} path={path} />
    </div>
  )
}
