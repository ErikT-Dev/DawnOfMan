import * as v from "valibot";
import { scaledMs } from "../rules/scaledMs";
import { EVERYONE_AWAY_LASTS_MS } from "./EVERYONE_AWAY_LASTS_MS";
import { hasTable } from "./hasTable";
import { isBot } from "./isBot";
import { playersStillIn } from "./playersStillIn";
import type { RoomMatch } from "./RoomMatch";
import type { RoomSql } from "./RoomSql";

const CREATE_TABLE = `CREATE TABLE IF NOT EXISTS everyone_away (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  away_at INTEGER NOT NULL
)`;

const ROWS_SCHEMA = v.array(v.object({ awayAt: v.number() }));

function isEveryoneAwayFrom(room: RoomMatch): boolean {
  return playersStillIn(room).every(
    ({ account, seat }) => isBot(account) || room.awaySeats.includes(seat),
  );
}

export class EveryoneAway {
  private since: number | null = null;

  constructor(private readonly sql: RoomSql) {}

  load(): void {
    const rows = hasTable(this.sql, "everyone_away")
      ? this.sql.exec("SELECT away_at AS awayAt FROM everyone_away").toArray()
      : [];
    this.since = v.parse(ROWS_SCHEMA, rows)[0]?.awayAt ?? null;
  }

  notice(room: RoomMatch, now: number): void {
    const isEveryoneAway = isEveryoneAwayFrom(room);
    if (isEveryoneAway && this.since === null) {
      this.sql.exec(CREATE_TABLE);
      this.sql.exec("INSERT INTO everyone_away (id, away_at) VALUES (1, ?)", now);
      this.since = now;
    } else if (!isEveryoneAway) {
      this.forget();
    }
  }

  forget(): void {
    if (this.since !== null) {
      this.sql.exec("DELETE FROM everyone_away");
      this.since = null;
    }
  }

  closesAt({ state }: RoomMatch): number | null {
    return this.since === null ? null : this.since + scaledMs(state, EVERYONE_AWAY_LASTS_MS);
  }
}
