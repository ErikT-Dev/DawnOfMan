import type { HexKey } from "../../../shared/HexKey";
import type { PlayerView } from "../../../shared/PlayerView";
import { domesticationOnHex } from "../../domesticationOnHex";
import { settlementOnHex } from "../../settlementOnHex";
import { unitOnHex } from "../../unitOnHex";
import type { EventRoom } from "./EventRoom";

export function eventRoomOf(view: PlayerView, at: HexKey): EventRoom {
  const hasUnit = unitOnHex(view, at) !== null;
  const hasSettlement = settlementOnHex(view, at) !== null;
  const hasDomestication = domesticationOnHex(view, at) !== null;
  if (hasUnit && hasSettlement && hasDomestication) {
    return "none";
  }
  if (hasUnit && (hasSettlement || hasDomestication)) {
    return "right side";
  }
  if (hasSettlement && hasDomestication) {
    return "left side";
  }
  return hasUnit || hasSettlement || hasDomestication ? "both sides" : "whole tile";
}
