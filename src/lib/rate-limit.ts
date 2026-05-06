type Entry = { count: number; windowStart: number }

const store = new Map<string, Entry>()

export function enforceRateLimit(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now()
  const current = store.get(key)
  if (!current || now - current.windowStart > windowMs) {
    store.set(key, { count: 1, windowStart: now })
    return true
  }
  if (current.count >= limit) return false
  current.count += 1
  store.set(key, current)
  return true
}
