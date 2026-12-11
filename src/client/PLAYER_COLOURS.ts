import type { Seat } from "../shared/Seat";
import type { PlayerColour } from "./PlayerColour";

export const PLAYER_COLOURS: Readonly<Record<Seat, PlayerColour>> = {
  1: "blue",
  2: "red",
  3: "purple",
  4: "yellow",
};
