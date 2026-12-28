const WHOLE_FOLDER = "/**";
const WILDCARDS = /[*?[\]!+]/;

function isIgnoredBy(pattern: string, path: string): boolean {
  const folder = pattern.endsWith(WHOLE_FOLDER) ? pattern.slice(0, -WHOLE_FOLDER.length) : null;
  if (WILDCARDS.test(folder ?? pattern)) {
    throw new Error(`The release cannot read the paths-ignore pattern ${pattern}.`);
  }
  return folder === null ? path === pattern : path.startsWith(`${folder}/`);
}

export function startsDeploy(
  changedPaths: ReadonlyArray<string>,
  ignoredPaths: ReadonlyArray<string>,
): boolean {
  return changedPaths.some((path) => !ignoredPaths.some((pattern) => isIgnoredBy(pattern, path)));
}
