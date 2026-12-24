import type { ReasonCode } from "../shared/ReasonCode";
import type { SiteFailure } from "./SiteFailure";

export type TestRoomFailure = ReasonCode | SiteFailure | "wrong_secret";
