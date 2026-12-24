import * as v from "valibot";
import { accountNamed } from "./accountNamed.ts";
import { connectAccount } from "./connectAccount.ts";
import { describeSiteReply } from "./describeSiteReply.ts";
import { GIVEN_SITE_SCHEMA } from "./GIVEN_SITE_SCHEMA.ts";
import { giveMatch } from "./giveMatch.ts";
import { humanCheckField } from "./humanCheckField.ts";
import { keepAccount } from "./keepAccount.ts";
import { postAs } from "./postAs.ts";
import { queryRows } from "./queryRows.ts";
import { runSiteStep } from "./runSiteStep.ts";
import { seedLogin } from "./seedLogin.ts";
import { seedRegistration } from "./seedRegistration.ts";
import { seedSavedGames } from "./seedSavedGames.ts";
import { seedSavedRoom } from "./seedSavedRoom.ts";
import { seedSentEmails } from "./seedSentEmails.ts";
import type { SiteContext } from "./SiteContext.ts";

const FIRST_TAB = 1;

type GivenRoom = v.InferOutput<typeof GIVEN_SITE_SCHEMA>["rooms"][number];

function expectAnswer(answer: string | null, wanted: string, what: string): void {
  if (answer !== wanted) {
    throw new Error(`${what} in given was answered ${String(answer)}`);
  }
}

async function createGivenRoom(context: SiteContext, room: GivenRoom): Promise<void> {
  const [owner = ""] = room.players;
  const reply = await postAs(context, owner, "create_room", {
    isPublic: room.public,
    size: room.size,
    ...humanCheckField(true),
  });
  if (!("view" in reply) || reply.view.room === null) {
    throw new Error(`the room ${room.code} in given could not be created`);
  }
  await queryRows(
    context.server,
    "UPDATE rooms SET code = ?1 WHERE code = ?2",
    room.code,
    reply.view.room.code,
  );
}

async function seedWaitingRoom(context: SiteContext, room: GivenRoom): Promise<void> {
  const [owner = "", ...joiners] = room.players;
  for (const name of joiners) {
    const answer = await runSiteStep(context, { action: "join_room", as: name, token: "own", code: room.code });
    expectAnswer(answer, "site_view", `${name} joining ${room.code}`);
  }
  await connectAccount(context, owner, FIRST_TAB);
}

async function seedRunningRoom(context: SiteContext, room: GivenRoom): Promise<void> {
  const { code, players, match } = room;
  for (const name of players.slice(1)) {
    const reply = await postAs(context, name, "join_room", { code });
    expectAnswer(describeSiteReply(reply), "site_view", `${name} joining ${code}`);
  }
  for (const name of players) {
    const reply = await postAs(context, name, "answer_start", { answer: "yes" });
    expectAnswer(describeSiteReply(reply), "site_view", `${name} accepting the start of ${code}`);
  }
  if (match !== undefined) {
    await giveMatch(context.server, { code, players, match });
  }
  for (const name of players) {
    await connectAccount(context, name, FIRST_TAB);
  }
}

async function seedRoom(context: SiteContext, room: GivenRoom): Promise<void> {
  if (room.state === "saved") {
    await seedSavedRoom(context.server, room);
    return;
  }
  await createGivenRoom(context, room);
  await (room.state === "waiting"
    ? seedWaitingRoom(context, room)
    : seedRunningRoom(context, room));
}

export async function seedSiteGiven(
  context: SiteContext,
  given: Readonly<Record<string, unknown>>,
): Promise<void> {
  const { accounts, rooms, today } = v.parse(GIVEN_SITE_SCHEMA, given);
  for (const account of accounts) {
    const { name } = account;
    const answer = await runSiteStep(context, {
      action: "make_guest",
      as: name,
      token: "own",
      username: name,
      human_check: true,
    });
    expectAnswer(answer, "guest_made", `the guest ${name}`);
    await seedRegistration(context.server, account);
    await seedSentEmails(context.server, account.emails_today, name);
  }
  await seedSentEmails(context.server, today.emails, null);
  for (const room of rooms) {
    await seedRoom(context, room);
  }
  for (const account of accounts) {
    await seedSavedGames(context.server, account);
    await seedLogin(context, account);
  }
  for (const account of context.accounts.values()) {
    const deliveredFrom = account.connection?.messages().length ?? 0;
    keepAccount(context, { ...accountNamed(context, account.name), deliveredFrom });
  }
}
