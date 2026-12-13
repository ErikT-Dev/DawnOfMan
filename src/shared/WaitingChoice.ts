import type { Resource } from "./Resource";
import type { Seat } from "./Seat";

export type WaitingChoice = {
  readonly kind: "make_room";
  readonly by: Seat;
  readonly resource: Resource;
};
