export type WorkflowRun = {
  readonly path: string;
  readonly status: string;
  readonly conclusion: string | null;
  readonly run_started_at: string;
  readonly html_url: string;
};
