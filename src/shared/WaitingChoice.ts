import type { EscapeChoice } from "./EscapeChoice";
import type { LoseUnitChoice } from "./LoseUnitChoice";
import type { MakeRoomChoice } from "./MakeRoomChoice";

export type WaitingChoice = MakeRoomChoice | LoseUnitChoice | EscapeChoice;
