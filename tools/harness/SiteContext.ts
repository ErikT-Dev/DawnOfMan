import type { TestHarness } from "wrangler";
import type { SiteAccount } from "./SiteAccount.ts";

export type SiteContext = {
  readonly server: TestHarness;
  readonly accounts: Map<string, SiteAccount>;
  readonly stepReplies: Array<string | null>;
  readonly problems: Array<string>;
};
