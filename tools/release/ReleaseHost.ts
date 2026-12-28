import type { PushOutcome } from "./PushOutcome.ts";
import type { SiteRequest } from "./SiteRequest.ts";

export type ReleaseHost = {
  readonly say: (line: string) => void;
  readonly findProblem: () => string | null;
  readonly askSite: SiteRequest;
  readonly push: () => Promise<PushOutcome>;
  readonly isStopRequested: () => boolean;
};
