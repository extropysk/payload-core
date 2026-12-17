const isObject = (item: unknown): item is Record<string, unknown> =>
  Boolean(item) && typeof item === 'object' && !Array.isArray(item)

/** Deep merges `source` into a copy of `target`. Arrays and other values are replaced. */
export default function deepMerge<T, R>(target: T, source: R): T {
  const output: Record<string, unknown> = { ...(target as Record<string, unknown>) }
  if (isObject(target) && isObject(source)) {
    Object.keys(source).forEach(key => {
      const value = source[key]
      if (isObject(value) && key in target) {
        output[key] = deepMerge(target[key], value)
      } else {
        output[key] = value
      }
    })
  }

  return output as T
}

export { deepMerge, isObject }
