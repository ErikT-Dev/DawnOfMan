import type { UseAbilityIntent } from "../shared/UseAbilityIntent";
import type { Seat } from "../shared/Seat";

export type UseAbilityAction = UseAbilityIntent & {
  readonly by: Seat;
};
