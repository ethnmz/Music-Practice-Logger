// Simple browser-compatible ID generator
export function nanoid(): string {
  return crypto.randomUUID()
}
