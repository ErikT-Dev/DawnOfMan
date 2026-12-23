import type { SiteView } from "../shared/SiteView";
import type { AccountPageProps } from "./AccountPageProps";

export type OwnAccountPageProps = AccountPageProps & {
  readonly account: SiteView;
};
