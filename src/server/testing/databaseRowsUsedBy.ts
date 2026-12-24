import { env } from "cloudflare:workers";
import * as v from "valibot";
import { vi } from "vitest";

type Runner = Pick<D1PreparedStatement, "run" | "all" | "first">;

type RowsUsed = { readonly read: number; readonly written: number };

const RUNNER_SCHEMA = v.custom<Runner>((value) => typeof value === "object" && value !== null);
const RESULT_SCHEMA = v.object({
  meta: v.object({ rows_read: v.number(), rows_written: v.number() }),
});
const BATCHES_SCHEMA = v.array(v.array(RESULT_SCHEMA));
const RUNS_SCHEMA = v.array(RESULT_SCHEMA);

function statementPrototype(): Runner {
  return v.parse(RUNNER_SCHEMA, Object.getPrototypeOf(env.DB.prepare("SELECT 1")));
}

async function firstOfAll(this: Runner, column?: string): Promise<unknown> {
  const { results } = await this.all();
  const [row] = results;
  return column === undefined ? (row ?? null) : (row?.[column] ?? null);
}

export async function databaseRowsUsedBy(act: () => Promise<unknown>): Promise<RowsUsed> {
  const batches = vi.spyOn(env.DB, "batch");
  const statements = statementPrototype();
  const runs = vi.spyOn(statements, "run");
  const queries = vi.spyOn(statements, "all");
  const firsts = vi.spyOn(statements, "first").mockImplementation(firstOfAll);
  try {
    await act();
    const answers = [
      ...v.parse(BATCHES_SCHEMA, await Promise.all(batches.mock.results.map(valueOf))).flat(),
      ...v.parse(RUNS_SCHEMA, await Promise.all(runs.mock.results.map(valueOf))),
      ...v.parse(RUNS_SCHEMA, await Promise.all(queries.mock.results.map(valueOf))),
    ];
    return {
      read: answers.reduce((sum, { meta }) => sum + meta.rows_read, 0),
      written: answers.reduce((sum, { meta }) => sum + meta.rows_written, 0),
    };
  } finally {
    batches.mockRestore();
    runs.mockRestore();
    queries.mockRestore();
    firsts.mockRestore();
  }
}

function valueOf({ value }: { readonly value: unknown }): unknown {
  return value;
}
