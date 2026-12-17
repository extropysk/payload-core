import type { FieldHook } from 'payload'

import { getIdFromObject } from '@extropysk/express-core'

export const populateUser: FieldHook = async ({ data, req }) => {
  const { payload, locale } = req
  if (!data?.user) return null
  const user = await payload.findByID({
    id: getIdFromObject(data.user),
    collection: 'users',
    depth: 0,
    locale,
    overrideAccess: true,
    req,
  })

  return {
    id: user.id,
    name: (user as { name?: string }).name,
  }
}
