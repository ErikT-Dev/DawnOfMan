import type { ACCOUNT_STEP_ACTIONS } from "./ACCOUNT_STEP_ACTIONS.ts";
import type { SiteStep } from "./SiteStep.ts";

export type AccountStep = Extract<
  SiteStep,
  { readonly action: (typeof ACCOUNT_STEP_ACTIONS)[number] }
>;
