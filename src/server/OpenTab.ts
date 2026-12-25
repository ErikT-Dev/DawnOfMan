import type { SessionToken } from "../shared/SessionToken";
import type { OnlinePlayer } from "./OnlinePlayer";

export type OpenTab = {
  readonly token: SessionToken | null;
  readonly player: OnlinePlayer | null;
  readonly hasMaintenancePass: boolean;
};
