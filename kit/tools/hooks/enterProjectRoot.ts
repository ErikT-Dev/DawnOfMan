export function enterProjectRoot(): void {
  const projectRoot = process.env["CLAUDE_PROJECT_DIR"];
  if (projectRoot !== undefined && projectRoot !== "") {
    process.chdir(projectRoot);
  }
}
