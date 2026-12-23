import type { GuestMadeMessage } from "./GuestMadeMessage";
import type { LoggedOutMessage } from "./LoggedOutMessage";
import type { RejectedMessage } from "./RejectedMessage";
import type { SiteViewMessage } from "./SiteViewMessage";

export type SiteReply = GuestMadeMessage | SiteViewMessage | LoggedOutMessage | RejectedMessage;
