import type { AbilityView } from "./AbilityView";
import type { ActionCheck } from "./ActionCheck";

export type AbilityCheck = {
  readonly kind: AbilityView["kind"];
  readonly tech: string;
  readonly check: ActionCheck;
};
