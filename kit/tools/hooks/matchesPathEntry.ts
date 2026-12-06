export function matchesPathEntry(projectPath: string, entry: string): boolean {
  return entry.endsWith("/") ? projectPath.startsWith(entry) : projectPath === entry;
}
