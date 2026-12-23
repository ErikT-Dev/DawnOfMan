import { env } from "cloudflare:workers";
import * as v from "valibot";
import { vi } from "vitest";

type Runner = Pick<D1PreparedStatement, "run">;

const RUNNER_SCHEMA = v.custom<Runner>((value) => typeof value === "object" && value !== null);
const RESULT_SCHEMA = v.object({ meta: v.object({ rows_written: v.number() }) });
const BATCHES_SCHEMA = v.array(v.array(RESULT_SCHEMA));
const RUNS_SCHEMA = v.array(RESULT_SCHEMA);

function statementPrototype(): Runner {
  return v.parse(RUNNER_SCHEMA, Object.getPrototypeOf(env.DB.prepare("SELECT 1")));
}

export async function rowsWrittenBy(act: () => Promise<unknown>): Promise<number> {
  const batches = vi.spyOn(env.DB, "batch");
  const runs = vi.spyOn(statementPrototype(), "run");
  try {
    await act();
    const answers = [
      ...v.parse(BATCHES_SCHEMA, await Promise.all(batches.mock.results.map(valueOf))).flat(),
      ...v.parse(RUNS_SCHEMA, await Promise.all(runs.mock.results.map(valueOf))),
    ];
    return answers.reduce((sum, { meta }) => sum + meta.rows_written, 0);
  } finally {
    batches.mockRestore();
    runs.mockRestore();
  }
}

function valueOf({ value }: { readonly value: unknown }): unknown {
  return value;
}
