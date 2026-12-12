import { DatabaseSync } from "node:sqlite";
import type { MemoryRoomStorage } from "./MemoryRoomStorage.ts";

const READING_STATEMENT = /^\s*(?:SELECT|WITH)\b/iu;

function readBytes(database: DatabaseSync, query: string): number {
  const row = database.prepare(query).get();
  const bytes = row === undefined ? 0 : row["bytes"];
  return typeof bytes === "number" ? bytes : 0;
}

export function createMemoryRoomStorage(): MemoryRoomStorage {
  const database = new DatabaseSync(":memory:");
  return {
    sql: {
      exec: (query, ...bindings) => {
        const statement = database.prepare(query);
        if (READING_STATEMENT.test(query)) {
          const rows = statement.all(...bindings);
          return {
            rowsWritten: 0,
            toArray: () => rows,
            one: () => {
              const [row] = rows;
              if (row === undefined || rows.length > 1) {
                throw new Error(`expected exactly one row from ${query}`);
              }
              return row;
            },
          };
        }
        const { changes } = statement.run(...bindings);
        return {
          rowsWritten: Number(changes),
          toArray: () => [],
          one: () => {
            throw new Error(`${query} returns no rows`);
          },
        };
      },
    },
    stateRowBytes: () =>
      readBytes(
        database,
        `SELECT length(CAST(setup AS BLOB)) + length(CAST(state AS BLOB)) AS bytes
         FROM saved_match`,
      ),
    savedMatchBytes: () =>
      readBytes(
        database,
        `SELECT (SELECT length(CAST(setup AS BLOB)) + length(CAST(state AS BLOB))
                 FROM saved_match)
              + (SELECT coalesce(sum(length(CAST(action_id AS BLOB)) + length(CAST(action AS BLOB))), 0)
                 FROM action_log) AS bytes`,
      ),
    close: () => {
      database.close();
    },
  };
}
