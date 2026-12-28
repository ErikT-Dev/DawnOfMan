export type CommandRunner = (
  command: "git" | "gh",
  parameters: ReadonlyArray<string>,
) => { readonly isDone: boolean; readonly output: string; readonly errors: string };
