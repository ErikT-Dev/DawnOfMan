export function readDesignToken(name: string): string {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}
