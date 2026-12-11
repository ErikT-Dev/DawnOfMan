import type { Result } from "../shared/Result";
import type { SiteIntent } from "../shared/SiteIntent";
import type { SiteReply } from "../shared/SiteReply";
import type { SiteFailure } from "./SiteFailure";

export type SitePost = (intent: SiteIntent) => Promise<Result<SiteReply, SiteFailure>>;
