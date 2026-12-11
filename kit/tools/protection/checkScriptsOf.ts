import { isRecord } from "./isRecord.ts";

const NPM_RUN = /npm run(?:-script)? (?:-s |--silent )?([\w:.-]+)/g;

export function checkScriptsOf(packageJson: unknown): Readonly<Record<string, string>> {
  const scripts = isRecord(packageJson) ? packageJson["scripts"] : undefined;
  if (!isRecord(scripts)) {
    return {};
  }
  const reached: Record<string, string> = {};
  const waiting = ["check"];
  for (let name = waiting.pop(); name !== undefined; name = waiting.pop()) {
    const command = scripts[name];
    if (typeof command !== "string" || name in reached) {
      continue;
    }
    reached[name] = command;
    waiting.push(...[...command.matchAll(NPM_RUN)].map((match) => match[1] ?? ""));
  }
  return reached;
}
