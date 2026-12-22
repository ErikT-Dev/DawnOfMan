import { REAL_CLOCK_SCALE } from "../rules/REAL_CLOCK_SCALE";

export function clockScaleOf(env: object): number {
  const setting: unknown = "CLOCK_SCALE" in env ? env.CLOCK_SCALE : undefined;
  const scale = typeof setting === "string" && setting !== "" ? Number(setting) : Number.NaN;
  return Number.isFinite(scale) && scale > 0 ? scale : REAL_CLOCK_SCALE;
}
