import type { HarnessFiles } from "./HarnessFiles.ts";
import type { HarnessProblem } from "./HarnessProblem.ts";

export type ProjectHarnessCheck = (files: HarnessFiles) => ReadonlyArray<HarnessProblem>;
