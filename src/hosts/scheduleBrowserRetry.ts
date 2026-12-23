export function scheduleBrowserRetry(retry: () => void, delayMs: number): void {
  window.setTimeout(retry, delayMs);
}
