import type { AnswerStartIntent } from "./AnswerStartIntent";
import type { CreateRoomIntent } from "./CreateRoomIntent";
import type { JoinRoomIntent } from "./JoinRoomIntent";
import type { LogOutIntent } from "./LogOutIntent";
import type { MakeGuestIntent } from "./MakeGuestIntent";
import type { OpenSiteIntent } from "./OpenSiteIntent";

export type SiteIntent =
  | OpenSiteIntent
  | MakeGuestIntent
  | CreateRoomIntent
  | JoinRoomIntent
  | AnswerStartIntent
  | LogOutIntent;
