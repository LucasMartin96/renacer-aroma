// Wraps localStorage access in try/catch so Safari private mode or a user
// with storage disabled degrades to a silent no-op instead of crashing the
// app (design decision — cart hydration/persist must never throw).
export function readStorage(key: string): string | null {
  try {
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}

export function writeStorage(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value)
  } catch {
    // Storage unavailable — silently no-op, matching readStorage's contract.
  }
}
