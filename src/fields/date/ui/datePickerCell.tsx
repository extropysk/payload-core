'use client'

import type { DefaultCellComponentProps } from 'payload'

import { useTranslation } from '@payloadcms/ui'
import { format } from 'date-fns'
import { cs, enUS, sk } from 'date-fns/locale'
import React, { useMemo } from 'react'

import { type DateClientProps, fromUtc, getDateFormat } from './shared.js'

const LOCALE_MAP = {
  cz: cs,
  en: enUS,
  sk,
} as const

type Props = DateClientProps & DefaultCellComponentProps

export const DatePickerCell: React.FC<Props> = ({ cellData, pickerAppearance, tz }) => {
  const { i18n } = useTranslation()
  const lng = i18n.language

  const displayedValue = useMemo(() => {
    if (typeof cellData !== 'string') return null
    return tz === 'UTC' ? fromUtc(cellData) : new Date(cellData)
  }, [tz, cellData])

  if (!displayedValue) return null

  const dateLocale = LOCALE_MAP[lng as keyof typeof LOCALE_MAP] ?? enUS
  return (
    <span>
      {format(displayedValue, getDateFormat(pickerAppearance, lng), { locale: dateLocale })}
    </span>
  )
}
