export function leaveBrowserAsNew(): void {
  window.history.replaceState(null, "", window.location.pathname);
  window.localStorage.clear();
  window.sessionStorage.clear();
}
