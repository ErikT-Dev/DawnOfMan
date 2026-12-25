import { settingOf } from "./settingOf";

export function wholeSettingOf(env: object, name: string, otherwise: number): number {
  const value = Number(settingOf(env, name) ?? Number.NaN);
  return Number.isInteger(value) && value > 0 ? value : otherwise;
}
