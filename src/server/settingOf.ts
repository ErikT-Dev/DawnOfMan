export function settingOf(env: object, name: string): string | null {
  const setting: unknown = Reflect.get(env, name);
  return typeof setting === "string" && setting !== "" ? setting : null;
}
