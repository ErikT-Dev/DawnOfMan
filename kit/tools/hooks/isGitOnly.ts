export function isGitOnly(command: string): boolean {
  if (command.includes(">")) {
    return false;
  }
  return command
    .split(/&&|\|\||[;|\n]/u)
    .map((part) => part.trim())
    .filter((part) => part !== "")
    .every(
      (part) => /^git\s/u.test(part) && !/^git\s+(checkout|restore|show|apply|am)\b/u.test(part),
    );
}
