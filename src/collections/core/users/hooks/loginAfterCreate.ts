import type { CollectionAfterChangeHook } from 'payload'

import { generatePayloadCookie } from 'payload'

/**
 * Signs in a user created by an anonymous client (sign-up) and returns the token in the
 * response body. Payload 3 has no `req.res`: the cookie goes to `req.responseHeaders`, which
 * the REST handler merges into the response.
 */
export const loginAfterCreate: CollectionAfterChangeHook = async ({
  collection,
  data,
  doc,
  operation,
  req,
}) => {
  if (operation !== 'create' || req.user) {
    return doc
  }

  const body = (req.data ?? data ?? {}) as { email?: string; password?: string }
  const { email, password } = body

  if (!email || !password) {
    return doc
  }

  const { token, user } = await req.payload.login({
    collection: collection.slug,
    data: { email, password },
    req,
  })

  if (token && collection.auth) {
    const cookie = generatePayloadCookie({
      collectionAuthConfig: collection.auth,
      cookiePrefix: req.payload.config.cookiePrefix,
      token,
    })
    req.responseHeaders ??= new Headers()
    req.responseHeaders.append('Set-Cookie', cookie)
  }

  return {
    ...doc,
    token,
    user,
  }
}
