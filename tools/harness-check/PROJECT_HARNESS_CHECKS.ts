import type { ProjectHarnessCheck } from "../../kit/tools/harness-check/ProjectHarnessCheck.ts";
import { checkRulebookIsPublished } from "../rulebook/checkRulebookIsPublished.ts";

export const PROJECT_HARNESS_CHECKS: ReadonlyArray<ProjectHarnessCheck> = [
  checkRulebookIsPublished,
];
