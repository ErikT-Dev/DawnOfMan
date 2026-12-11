import type { ServerMessage } from "../shared/ServerMessage";
import type { LoggedAction } from "./LoggedAction";
import type { RoomMatch } from "./RoomMatch";
import type { ViewDelivery } from "./ViewDelivery";

export type RoomMessageOutcome = {
  readonly room: RoomMatch;
  readonly reply: ServerMessage;
  readonly views: ReadonlyArray<ViewDelivery>;
  readonly accepted: LoggedAction | null;
};
