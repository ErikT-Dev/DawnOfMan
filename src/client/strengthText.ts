import type { TribeView } from "../shared/TribeView";

type Strengths = Pick<TribeView, "strength" | "strengthInEffect">;

export function strengthText({ strength, strengthInEffect }: Strengths): string {
  return strength === strengthInEffect
    ? String(strength)
    : `${String(strength)} (${String(strengthInEffect)})`;
}
