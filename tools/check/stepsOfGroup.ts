const TOGETHER = " + ";

export function stepsOfGroup(group: string): ReadonlyArray<string> {
  return group.split(TOGETHER).map((step) => step.trim());
}
