import type { AccountSteps } from "./AccountSteps";
import type { SiteStoreState } from "./SiteStoreState";

export type AccountPageProps = {
  readonly steps: AccountSteps;
  readonly state: SiteStoreState;
};
