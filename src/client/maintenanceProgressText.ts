import type { MaintenanceState } from "../shared/MaintenanceState";
import { countText } from "./countText";

export function maintenanceProgressText(
  { isUnderMaintenance, openRooms }: MaintenanceState,
  isSending: boolean,
): string {
  if (!isUnderMaintenance) {
    return "Switching it on closes every open room. Running matches are kept as saved games.";
  }
  if (openRooms === 0) {
    return "Every room is closed.";
  }
  const rooms = countText(openRooms, "room", "rooms");
  return isSending ? `Closing the open rooms: ${rooms} left.` : `Still open: ${rooms}.`;
}
