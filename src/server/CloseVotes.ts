import * as v from "valibot";
import type { ReasonCode } from "../shared/ReasonCode";
import { ACCOUNT_ID_SCHEMA } from "../shared/ACCOUNT_ID_SCHEMA";
import type { AccountId } from "../shared/AccountId";
import { CLOSE_VOTE_LASTS_MS } from "./CLOSE_VOTE_LASTS_MS";
import type { CloseVote } from "./CloseVote";
import { hasTable } from "./hasTable";
import { isBot } from "./isBot";
import { readStoredJson } from "./readStoredJson";
import type { RoomSql } from "./RoomSql";

const CREATE_TABLE = `CREATE TABLE IF NOT EXISTS close_vote (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  round INTEGER NOT NULL,
  callers TEXT NOT NULL,
  caller TEXT NOT NULL,
  asked TEXT NOT NULL,
  accepted TEXT NOT NULL,
  called_at INTEGER NOT NULL,
  is_open INTEGER NOT NULL
)`;

const READ_VOTE = `SELECT round, callers, caller, asked, accepted, called_at AS calledAt,
is_open AS isOpen FROM close_vote`;

const WRITE_VOTE = `INSERT OR REPLACE INTO close_vote
(id, round, callers, caller, asked, accepted, called_at, is_open) VALUES (1, ?, ?, ?, ?, ?, ?, ?)`;

const ACCOUNTS_SCHEMA = v.pipe(
  v.string(),
  v.transform((accounts) => readStoredJson(accounts, v.array(ACCOUNT_ID_SCHEMA))),
);

const ROWS_SCHEMA = v.array(
  v.object({
    round: v.number(),
    callers: ACCOUNTS_SCHEMA,
    caller: ACCOUNT_ID_SCHEMA,
    asked: ACCOUNTS_SCHEMA,
    accepted: ACCOUNTS_SCHEMA,
    calledAt: v.number(),
    isOpen: v.pipe(
      v.number(),
      v.transform((isOpen) => isOpen === 1),
    ),
  }),
);

type LatestVote = {
  readonly round: number;
  readonly callers: ReadonlyArray<AccountId>;
  readonly caller: AccountId;
  readonly asked: ReadonlyArray<AccountId>;
  readonly accepted: ReadonlyArray<AccountId>;
  readonly calledAt: number;
  readonly isOpen: boolean;
};

type CalledVote = {
  readonly caller: AccountId;
  readonly round: number;
  readonly asked: ReadonlyArray<AccountId>;
};

export class CloseVotes {
  private latest: LatestVote | null = null;
  private readonly sql: RoomSql;

  constructor(sql: RoomSql) {
    this.sql = sql;
  }

  load(): void {
    const rows = hasTable(this.sql, "close_vote") ? this.sql.exec(READ_VOTE).toArray() : [];
    this.latest = v.parse(ROWS_SCHEMA, rows)[0] ?? null;
  }

  endsAt(): number | null {
    return this.latest?.isOpen === true ? this.latest.calledAt + CLOSE_VOTE_LASTS_MS : null;
  }

  current(now: number): CloseVote | null {
    const endsAt = this.endsAt();
    if (this.latest === null || endsAt === null || endsAt <= now) {
      return null;
    }
    const { caller, asked, accepted } = this.latest;
    return { caller, asked, accepted, endsAt };
  }

  roundOfCallBy(account: AccountId): number | null {
    return this.latest?.callers.includes(account) === true ? this.latest.round : null;
  }

  isAcceptedByAll(): boolean {
    return this.latest?.isOpen === true && this.latest.accepted.length === this.latest.asked.length;
  }

  call({ caller, round, asked }: CalledVote, now: number): ReasonCode | null {
    if (this.current(now) !== null) {
      return "vote_open";
    }
    const callers = this.latest?.round === round ? this.latest.callers : [];
    if (callers.includes(caller)) {
      return "vote_limit";
    }
    this.keep({
      round,
      callers: [...callers, caller],
      caller,
      asked,
      accepted: asked.filter(isBot),
      calledAt: now,
      isOpen: true,
    });
    return null;
  }

  answer(account: AccountId, answer: "yes" | "no", now: number): ReasonCode | null {
    const vote = this.current(now);
    if (this.latest === null || vote?.asked.includes(account) !== true) {
      return "no_question_open";
    }
    if (vote.accepted.includes(account)) {
      return answer === "yes" ? null : "no_question_open";
    }
    this.keep(
      answer === "yes"
        ? { ...this.latest, accepted: [...vote.accepted, account] }
        : { ...this.latest, isOpen: false },
    );
    return null;
  }

  removeLeavers(leavers: ReadonlyArray<AccountId>): void {
    if (this.latest?.isOpen !== true) {
      return;
    }
    const { caller, asked, accepted } = this.latest;
    if (leavers.includes(caller)) {
      this.end();
    } else if (asked.some((account) => leavers.includes(account))) {
      this.keep({
        ...this.latest,
        asked: asked.filter((account) => !leavers.includes(account)),
        accepted: accepted.filter((account) => !leavers.includes(account)),
      });
    }
  }

  end(): void {
    if (this.latest?.isOpen === true) {
      this.keep({ ...this.latest, isOpen: false });
    }
  }

  private keep(vote: LatestVote): void {
    this.sql.exec(CREATE_TABLE);
    this.sql.exec(
      WRITE_VOTE,
      vote.round,
      JSON.stringify(vote.callers),
      vote.caller,
      JSON.stringify(vote.asked),
      JSON.stringify(vote.accepted),
      vote.calledAt,
      vote.isOpen ? 1 : 0,
    );
    this.latest = vote;
  }
}
