/**
 * Safe localStorage wrapper that catches quota exceeded and
 * other storage errors instead of throwing.
 */

export function safeGetItem<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return null;
    return JSON.parse(raw) as T;
  } catch {
    // Storage not available, quota exceeded, or corrupt data
    return null;
  }
}

export function safeSetItem(key: string, value: unknown): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    // Quota exceeded or storage not available
    console.warn(`Failed to write to localStorage key "${key}"`);
    return false;
  }
}

export function safeRemoveItem(key: string): void {
  try {
    localStorage.removeItem(key);
  } catch {
    // Best-effort
  }
}
