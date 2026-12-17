import type { Plugin } from 'payload'

import type { Guard } from '@extropysk/express-core'

import { users } from '../collections/core/users/index.js'

interface Args {
  guard: Guard
  roles?: string[]
}

const GROUP = 'core'

export const corePlugin =
  (args: Args): Plugin =>
  incomingConfig => {
    const { guard, roles = ['admin'] } = args

    return {
      ...incomingConfig,
      admin: {
        ...(incomingConfig.admin || {}),
        user: 'users',
      },
      collections: [...(incomingConfig.collections || []), users({ guard, roles, group: GROUP })],
    }
  }
