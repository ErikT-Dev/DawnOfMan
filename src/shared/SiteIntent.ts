import type { AnswerStartIntent } from "./AnswerStartIntent";
import type { CreateRoomIntent } from "./CreateRoomIntent";
import type { JoinRoomIntent } from "./JoinRoomIntent";
import type { LogInIntent } from "./LogInIntent";
import type { LogOutIntent } from "./LogOutIntent";
import type { MakeGuestIntent } from "./MakeGuestIntent";
import type { OpenSiteIntent } from "./OpenSiteIntent";
import type { SignUpIntent } from "./SignUpIntent";

export type SiteIntent =
  | OpenSiteIntent
  | MakeGuestIntent
  | SignUpIntent
  | LogInIntent
  | CreateRoomIntent
  | JoinRoomIntent
  | AnswerStartIntent
  | LogOutIntent;
