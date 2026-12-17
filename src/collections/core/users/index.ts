import type { Access, CollectionConfig } from 'payload'

import { translate } from '../../../translations/index.js'

import { loginAfterCreate } from './hooks/loginAfterCreate.js'
import { Guard } from '@extropysk/express-core'
import { rolesField } from '../../../fields/roles/index.js'

interface Args {
  guard: Guard
  group: string
  roles: string[]
}

export const users = ({ guard, roles, group }: Args): CollectionConfig => {
  const self: Access = ({ req: { user } }) => {
    if (!user) return false

    if (guard.checkAdmin(user)) return true

    return {
      id: { equals: user?.id },
    }
  }

  return {
    slug: 'users',
    access: {
      admin: () => true,
      create: guard.admin,
      delete: guard.admin,
      read: self,
      update: self,
    },
    admin: {
      defaultColumns: ['name', 'email'],
      group,
      hidden: ({ user }) => !guard.checkAdmin(user),
      useAsTitle: 'email',
    },
    auth: {
      cookies: {
        secure: true,
        sameSite: 'Lax',
      },
    },
    fields: [
      {
        name: 'name',
        type: 'text',
        label: translate('fields:nameSurname.label'),
      },
      rolesField({ guard, roles }),
    ],
    hooks: {
      afterChange: [loginAfterCreate],
    },
    timestamps: true,
    labels: {
      plural: translate('collections:users.labels.plural'),
      singular: translate('collections:users.labels.singular'),
    },
  }
}
