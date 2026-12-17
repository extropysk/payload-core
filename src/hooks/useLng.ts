'use client'

import { useTranslation } from '@payloadcms/ui'

import { DEFAULT_LNG, type Lng, translations } from '../translations/index.js'

/** The admin UI language, or English when the package has no translations for it. */
export const useLng = (): Lng => {
  const { i18n } = useTranslation()
  return (i18n.language in translations ? i18n.language : DEFAULT_LNG) as Lng
}
