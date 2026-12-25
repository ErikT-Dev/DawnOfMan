import { env } from "cloudflare:workers";
import { beforeEach, describe, expect, it } from "vitest";
import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import type { AccountId } from "../shared/AccountId";
import { newAccountId } from "./newAccountId";
import { releaseEmail } from "./releaseEmail";
import { reserveEmail } from "./reserveEmail";

const SITE_CAP = 90;

async function reserveFor(
  accountId: AccountId,
  email: string,
): Promise<Awaited<ReturnType<typeof reserveEmail>>> {
  return reserveEmail(env.DB, accountId, email);
}

async function reserveMany(count: number): Promise<ReadonlyArray<Result<unknown, ReasonCode>>> {
  return Promise.all(
    Array.from({ length: count }, async () => {
      const accountId = newAccountId();
      return reserveFor(accountId, `${accountId}@example.com`);
    }),
  );
}

async function storedCount(): Promise<number | null> {
  return env.DB.prepare("SELECT COUNT(*) AS emails FROM sent_emails").first<number>("emails");
}

describe("the limits on emails", () => {
  beforeEach(async () => {
    await env.DB.prepare("DELETE FROM sent_emails").run();
  });

  it("allows an account 3 emails a day, whatever the address", async () => {
    const accountId = newAccountId();
    for (const name of ["one", "two", "three"]) {
      expect((await reserveFor(accountId, `${name}@example.com`)).ok).toBe(true);
    }

    expect(await reserveFor(accountId, "four@example.com")).toEqual({
      ok: false,
      error: "email_limit_reached",
    });
    expect(await storedCount()).toBe(3);
  });

  it("allows an address 3 emails a day, whatever the account and the spelling", async () => {
    for (const email of [
      "annbrown@gmail.com",
      "Ann.Brown+x@gmail.com",
      "annbrown@googlemail.com",
    ]) {
      expect((await reserveFor(newAccountId(), email)).ok).toBe(true);
    }

    expect(await reserveFor(newAccountId(), "ANNBROWN@gmail.com")).toEqual({
      ok: false,
      error: "email_limit_reached",
    });
  });

  it("allows the whole site 90 emails a day, also when they are asked for at once", async () => {
    const answers = await reserveMany(SITE_CAP + 5);

    const refused = answers.filter((answer) => !answer.ok);
    expect(answers.length - refused.length).toBe(SITE_CAP);
    expect(refused).toEqual(
      Array.from({ length: 5 }, () => ({ ok: false, error: "site_daily_cap" })),
    );
    expect(await storedCount()).toBe(SITE_CAP);
  });

  it("counts again from zero once the UTC day has ended", async () => {
    await reserveMany(SITE_CAP);
    await env.DB.prepare("UPDATE sent_emails SET day_ends_at = ?").bind(Date.now()).run();

    expect((await reserveFor(newAccountId(), "tomorrow@example.com")).ok).toBe(true);
  });

  it("gives back a place that is released", async () => {
    const accountId = newAccountId();
    await reserveFor(accountId, "again@example.com");
    await reserveFor(accountId, "again@example.com");
    const third = await reserveFor(accountId, "again@example.com");
    if (third.ok) {
      await releaseEmail(env.DB, third.value);
    }

    expect((await reserveFor(accountId, "again@example.com")).ok).toBe(true);
  });

  it("keeps no address in plain form", async () => {
    await reserveFor(newAccountId(), "private@example.com");

    const { results } = await env.DB.prepare("SELECT * FROM sent_emails").all();

    expect(JSON.stringify(results)).not.toContain("private");
  });
});
