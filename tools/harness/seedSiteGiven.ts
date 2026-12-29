import { endOfUtcDay } from "../../src/server/endOfUtcDay.ts";
import { giveDayActions } from "./giveDayActions.ts";
import type { GivenDay } from "./GivenDay.ts";
import { seedDayActions } from "./seedDayActions.ts";
import * as v from "valibot";
import { accountNamed } from "./accountNamed.ts";
import { closeGivenMatch } from "./closeGivenMatch.ts";
import { connectAccount } from "./connectAccount.ts";
import { describeSiteReply } from "./describeSiteReply.ts";
import { GIVEN_SITE_SCHEMA } from "./GIVEN_SITE_SCHEMA.ts";
import { endGivenMatch } from "./endGivenMatch.ts";
import type { GivenAccount } from "./GivenAccount.ts";
import { giveMatch } from "./giveMatch.ts";
import { humanCheckField } from "./humanCheckField.ts";
import { keepAccount } from "./keepAccount.ts";
import { postAs } from "./postAs.ts";
import { queryRows } from "./queryRows.ts";
import { queryRowsTogether } from "./queryRowsTogether.ts";
import { runSiteStep } from "./runSiteStep.ts";
import { seedChat } from "./seedChat.ts";
import { seedChatOfDay } from "./seedChatOfDay.ts";
import { seedLogin } from "./seedLogin.ts";
import { seedMatchStarts } from "./seedMatchStarts.ts";
import { seedRegistration } from "./seedRegistration.ts";
import { savedGamesOf } from "./savedGamesOf.ts";
import { seedSentEmails } from "./seedSentEmails.ts";
import { setMatchEndToNow } from "./setMatchEndToNow.ts";
import type { SiteContext } from "./SiteContext.ts";

const FIRST_TAB = 1;

const SWITCH_MAINTENANCE_ON = "INSERT INTO maintenance (id, on_since) VALUES (1, ?1)";

const COUNT_SAVED_GAMES_TOWARD_LIMIT = "UPDATE rooms SET is_test = 1 - ?1 WHERE state = 'saved'";

type GivenRoom = v.InferOutput<typeof GIVEN_SITE_SCHEMA>["rooms"][number];

function expectAnswer(answer: string | null, wanted: string, what: string): void {
  if (answer !== wanted) {
    throw new Error(`${what} in given was answered ${String(answer)}`);
  }
}

async function makeGivenGuest(context: SiteContext, name: string): Promise<void> {
  const answer = await runSiteStep(context, {
    action: "make_guest",
    as: name,
    token: "own",
    username: name,
    human_check: true,
  });
  expectAnswer(answer, "guest_made", `the guest ${name}`);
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

async function startGivenMatch(context: SiteContext, room: GivenRoom): Promise<void> {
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
}

async function connectPlayers(context: SiteContext, names: ReadonlyArray<string>): Promise<void> {
  for (const name of names) {
    await connectAccount(context, name, FIRST_TAB);
  }
}

async function seedRunningRoom(
  context: SiteContext,
  room: GivenRoom,
  day: GivenDay,
): Promise<void> {
  await startGivenMatch(context, room);
  await giveDayActions(context.server, room.code, day);
  const away = room.match?.away ?? [];
  await connectPlayers(
    context,
    room.players.filter((name, index) => !away.some((seat) => seat === index + 1)),
  );
}

async function seedEndedRoom(context: SiteContext, room: GivenRoom): Promise<void> {
  const { code, players, size } = room;
  const leavers = Array.from({ length: size - players.length }, (unused, index) => `Left${index + 1}`);
  for (const name of leavers) {
    await makeGivenGuest(context, name);
  }
  await startGivenMatch(context, { ...room, players: [...players, ...leavers] });
  await endGivenMatch(context.server, code);
  await connectPlayers(context, players);
  for (const name of leavers) {
    const reply = await postAs(context, name, "leave_room", { code });
    expectAnswer(describeSiteReply(reply), "site_view", `${name} leaving ${code}`);
  }
}

async function seedRoomOnSite(
  context: SiteContext,
  room: GivenRoom,
  day: GivenDay,
): Promise<void> {
  switch (room.state) {
    case "saved":
      await startGivenMatch(context, room);
      await seedChat(context.server, room.code, room.chat);
      return closeGivenMatch(context.server, room.code);
    case "waiting":
      return seedWaitingRoom(context, room);
    case "running":
      return seedRunningRoom(context, room, day);
    case "ended":
      return seedEndedRoom(context, room);
  }
}

function isSaved({ state }: GivenRoom): boolean {
  return state === "saved";
}

async function checkSavedGames(
  { server }: SiteContext,
  { name, saved_games: codes }: GivenAccount,
): Promise<void> {
  if (codes.length === 0) {
    return;
  }
  const saved = await savedGamesOf(server, name);
  const missing = codes.filter((code) => !saved.includes(code));
  if (missing.length > 0) {
    throw new Error(`the saved games ${missing.join(", ")} of ${name} have no saved room in given`);
  }
}

async function seedRoomBesideSavedGames(
  context: SiteContext,
  room: GivenRoom,
  day: GivenDay,
): Promise<void> {
  await queryRows(context.server, COUNT_SAVED_GAMES_TOWARD_LIMIT, 0);
  await createGivenRoom(context, room);
  await seedRoomOnSite(context, room, day);
  await queryRows(context.server, COUNT_SAVED_GAMES_TOWARD_LIMIT, 1);
}

async function seedRoom(context: SiteContext, room: GivenRoom, day: GivenDay): Promise<void> {
  if (room.state === "ended") {
    await seedRoomBesideSavedGames(context, room, day);
  } else {
    await createGivenRoom(context, room);
    await seedRoomOnSite(context, room, day);
  }
  if (!isSaved(room)) {
    await seedChat(context.server, room.code, room.chat);
  }
}

export async function seedSiteGiven(
  context: SiteContext,
  given: Readonly<Record<string, unknown>>,
): Promise<void> {
  const { accounts, rooms, today, now, maintenance: isUnderMaintenance } = v.parse(GIVEN_SITE_SCHEMA, given);
  const givenNow = Date.parse(now);
  const dayEndsAt = Date.now() + endOfUtcDay(givenNow) - givenNow;
  const actionsOf = Object.fromEntries(
    accounts.map((account) => [account.name, account.actions_today]),
  );
  for (const account of accounts) {
    const { name } = account;
    await makeGivenGuest(context, name);
    await seedRegistration(context.server, account);
    await seedSentEmails(context.server, account.emails_today, name, dayEndsAt);
  }
  await seedSentEmails(context.server, today.emails, null, dayEndsAt);
  const savedRoomsFirst = [...rooms.filter(isSaved), ...rooms.filter((room) => !isSaved(room))];
  for (const room of savedRoomsFirst) {
    await seedRoom(context, room, { dayEndsAt, actionsOf });
  }
  await queryRowsTogether(
    context.server,
    ["match_starts", "day_actions"].map((table) => ({ query: `DELETE FROM ${table}`, values: [] })),
  );
  await seedChatOfDay(context.server, today.chat_messages, dayEndsAt);
  await seedMatchStarts(context.server, today.matches_started, null, dayEndsAt);
  for (const account of accounts) {
    await seedMatchStarts(context.server, account.starts_today, account.name, dayEndsAt);
    await seedDayActions(context.server, account.actions_today, account.name, dayEndsAt);
    await checkSavedGames(context, account);
    await seedLogin(context, account);
  }
  for (const account of context.accounts.values()) {
    const deliveredFrom = account.connection?.messages().length ?? 0;
    keepAccount(context, { ...accountNamed(context, account.name), deliveredFrom });
  }
  if (isUnderMaintenance) {
    await queryRows(context.server, SWITCH_MAINTENANCE_ON, Date.now());
  }
  for (const { code } of rooms.filter(({ state }) => state === "ended")) {
    await setMatchEndToNow(context.server, code);
  }
}
