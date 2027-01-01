import type { ListPoint } from "./ListPoint";

export type HeldEntry = {
  readonly id: number;
  readonly pressedAt: ListPoint;
  readonly grip: ListPoint;
  readonly liftedTo: ListPoint | null;
};
