export type SiteCall = {
  readonly siteAddress: string;
  readonly background: Pick<ExecutionContext, "waitUntil">;
};
