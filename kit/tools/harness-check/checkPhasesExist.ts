import { HARNESS_PATHS } from "./HARNESS_PATHS.ts";
import type { HarnessFiles } from "./HarnessFiles.ts";
import type { HarnessProblem } from "./HarnessProblem.ts";
import { readPhaseStatuses } from "./readPhaseStatuses.ts";
import type { RequiredList } from "./RequiredList.ts";

export function checkPhasesExist(
  files: HarnessFiles,
  required: RequiredList,
): ReadonlyArray<HarnessProblem> {
  const statuses = readPhaseStatuses(files.planOverview);
  const phased = [
    ...required.scenarios.map(({ file, name, phase }) => ({ where: `${file}: ${name}`, phase })),
    ...required.invariants.map(({ id, phase }) => ({ where: id, phase })),
    ...required.budgets.map(({ id, phase }) => ({ where: id, phase })),
  ];
  return phased.flatMap(({ where, phase }) =>
    phase === undefined || statuses.has(phase)
      ? []
      : [
          {
            file: HARNESS_PATHS.required,
            where,
            message: `phase "${phase}" is not in the phase table of ${HARNESS_PATHS.planOverview}`,
          },
        ],
  );
}
