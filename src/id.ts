// Generates a unique id for each scene / cast member.
// crypto.randomUUID only exists on secure pages (https or localhost),
// so we keep a simple fallback instead of crashing.
export function newId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}