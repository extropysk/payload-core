import type { CollectionConfig } from 'payload'

import { Action, type Guard } from '@extropysk/express-core'
import path from 'path'

import { translate } from '../../translations/index.js'

interface Args {
  guard: Guard
  group: string
  /** Where files are stored without a storage adapter. Defaults to `<cwd>/media`. */
  staticDir?: string
}

export const media = ({ guard, group, staticDir }: Args): CollectionConfig => ({
  slug: 'media',
  access: {
    create: guard.checkPermission(group, Action.CREATE),
    delete: guard.checkPermission(group, Action.DELETE),
    read: () => true,
    update: guard.checkPermission(group, Action.UPDATE),
  },
  admin: {
    group,
    hidden: guard.isHidden(group),
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      label: translate('fields:alt.label'),
      localized: true,
    },
  ],
  labels: {
    plural: translate('collections:media.labels.plural'),
    singular: translate('collections:media.labels.singular'),
  },
  upload: {
    formatOptions: {
      format: 'webp',
      options: {
        quality: 80,
      },
    },
    mimeTypes: ['image/*'],
    staticDir: staticDir ?? path.resolve(process.cwd(), 'media'),
  },
  versions: false,
})
