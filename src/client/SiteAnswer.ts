import type { SiteFailure } from "../hosts/SiteFailure";
import type { Result } from "../shared/Result";
import type { SiteReply } from "../shared/SiteReply";

export type SiteAnswer = Result<SiteReply, SiteFailure>;
