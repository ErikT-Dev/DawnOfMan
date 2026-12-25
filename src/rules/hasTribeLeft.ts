import type { Tribe } from "./Tribe";

export function hasTribeLeft({ departure }: Pick<Tribe, "departure">): boolean {
  return departure !== null;
}
