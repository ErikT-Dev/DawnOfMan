import type { TestHarness } from "wrangler";
import type { SentEmail } from "./SentEmail.ts";
import type { SiteAccount } from "./SiteAccount.ts";

export type SiteContext = {
  readonly startedAt: number;
  readonly server: TestHarness;
  readonly accounts: Map<string, SiteAccount>;
  readonly stepReplies: Array<string | null>;
  readonly lastReplyTo: Map<string, string | null>;
  readonly emails: Array<SentEmail>;
  readonly exportedLogs: Array<ReadonlyArray<string>>;
  readonly problems: Array<string>;
};
