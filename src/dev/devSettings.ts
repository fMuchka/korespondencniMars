/**
 * Simple developer helpers.
 */
export function isDevEnabled() {
  return Boolean(import.meta.env.DEV);
}
