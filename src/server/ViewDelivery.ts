import type { Seat } from "../shared/Seat";
import type { ViewMessage } from "../shared/ViewMessage";

export type ViewDelivery = {
  readonly seat: Seat;
  readonly message: ViewMessage;
};
