export function phaseArgument(text: string): string | undefined {
  return /--phase[\s=]+"?([\w.-]+)/u.exec(text)?.[1];
}
