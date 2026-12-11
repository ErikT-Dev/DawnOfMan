import type { RequiredId } from "./RequiredId.ts";
import type { RequiredListReading } from "./RequiredListReading.ts";
import type { RequiredScenario } from "./RequiredScenario.ts";
import { isRecord } from "./isRecord.ts";

type Read<T> = { readonly values: ReadonlyArray<T>; readonly problems: ReadonlyArray<string> };

const PHASE_HELP = 'a phase is a quoted phase number from the phase table, like "07"';

function phaseOf(
  raw: unknown,
  inherited: string | undefined,
  where: string,
): Read<string | undefined> {
  if (raw === undefined) {
    return { values: [inherited], problems: [] };
  }
  if (typeof raw === "string" && raw.trim() !== "") {
    return { values: [raw.trim()], problems: [] };
  }
  return { values: [], problems: [`required.yaml ${where}: ${PHASE_HELP}`] };
}

function withPhase<T extends object>(value: T, phase: string | undefined): T {
  return phase === undefined ? value : { ...value, phase };
}

function readScenarioEntry(
  entry: unknown,
  file: string,
  filePhase: string | undefined,
): Read<RequiredScenario> {
  const where = `scenarios.${file}`;
  if (typeof entry === "string") {
    return { values: [withPhase({ file, name: entry }, filePhase)], problems: [] };
  }
  if (!isRecord(entry) || typeof entry["name"] !== "string") {
    return {
      values: [],
      problems: [`required.yaml ${where}: each entry is a name or { name, phase }`],
    };
  }
  const name = entry["name"];
  const phase = phaseOf(entry["phase"], filePhase, `${where}: ${name}`);
  return {
    values: phase.values.map((value) => withPhase({ file, name }, value)),
    problems: phase.problems,
  };
}

function readScenarioFile(file: string, raw: unknown): Read<RequiredScenario> {
  const where = `scenarios.${file}`;
  const isGrouped = isRecord(raw);
  const names = isGrouped ? raw["names"] : raw;
  const phase = phaseOf(isGrouped ? raw["phase"] : undefined, undefined, where);
  if (!Array.isArray(names)) {
    return {
      values: [],
      problems: [`required.yaml ${where}: must be a list of names, or { phase, names }`],
    };
  }
  const filePhase = phase.values[0];
  const entries = names.map((entry: unknown) => readScenarioEntry(entry, file, filePhase));
  return {
    values: entries.flatMap(({ values }) => values),
    problems: [...phase.problems, ...entries.flatMap(({ problems }) => problems)],
  };
}

function readScenarios(raw: unknown): Read<RequiredScenario> {
  if (!isRecord(raw)) {
    return {
      values: [],
      problems: ["required.yaml scenarios: must be a map from scenario file to its names"],
    };
  }
  const files = Object.entries(raw).map(([file, names]) => readScenarioFile(file, names));
  return {
    values: files.flatMap(({ values }) => values),
    problems: files.flatMap(({ problems }) => problems),
  };
}

function readIdEntry(entry: unknown, list: string): Read<RequiredId> {
  if (typeof entry === "string") {
    return { values: [{ id: entry }], problems: [] };
  }
  if (!isRecord(entry) || typeof entry["id"] !== "string") {
    return {
      values: [],
      problems: [`required.yaml ${list}: each entry is an id or { id, phase }`],
    };
  }
  const id = entry["id"];
  const phase = phaseOf(entry["phase"], undefined, `${list}: ${id}`);
  return {
    values: phase.values.map((value) => withPhase({ id }, value)),
    problems: phase.problems,
  };
}

function readIds(raw: unknown, list: string): Read<RequiredId> {
  if (!Array.isArray(raw)) {
    return { values: [], problems: [`required.yaml ${list}: must be a list of ids`] };
  }
  const entries = raw.map((entry: unknown) => readIdEntry(entry, list));
  return {
    values: entries.flatMap(({ values }) => values),
    problems: entries.flatMap(({ problems }) => problems),
  };
}

export function readRequiredList(parsed: unknown): RequiredListReading {
  if (!isRecord(parsed)) {
    return { isOk: false, error: ["required.yaml: must have scenarios, invariants and budgets"] };
  }
  const scenarios = readScenarios(parsed["scenarios"]);
  const invariants = readIds(parsed["invariants"], "invariants");
  const budgets = readIds(parsed["budgets"], "budgets");
  const problems = [...scenarios.problems, ...invariants.problems, ...budgets.problems];
  if (problems.length > 0) {
    return { isOk: false, error: problems };
  }
  return {
    isOk: true,
    value: {
      scenarios: scenarios.values,
      invariants: invariants.values,
      budgets: budgets.values,
    },
  };
}
