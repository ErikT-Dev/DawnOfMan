import * as v from "valibot";
import { HEX_COLOR_ENTRY } from "./HEX_COLOR_ENTRY";
import { PLAYER_ICON_PICTURES } from "./PLAYER_ICON_PICTURES";
import type { PlayerIcon } from "./PlayerIcon";

export const PLAYER_ICON_SCHEMA: v.GenericSchema<unknown, PlayerIcon> = v.object({
  picture: v.picklist(PLAYER_ICON_PICTURES),
  color: HEX_COLOR_ENTRY,
  background: HEX_COLOR_ENTRY,
});
