# Phase 11: Accounts

Status: done

## Goal

Players have accounts as the spec says: guests and registered users, signup with a confirmed
email address, login and logout, forgotten passwords, usernames and player icons, the list of
players online, and the privacy notice.

## Covers

- `accounts.md`: AC1.1–AC1.17 (finishing AC1.1 and AC1.2 from 02), AC2.1–AC2.6, AC3.1–AC3.2,
  AC4.1.

## Builds

1. Guest accounts in full, signup, confirming the address, login with a new token each time,
   logout, staying logged in, failed-login lockout, forgotten password and reset, changing the
   address, one account per address, deleting an account, and the 90-day cleanup of unused guests
   (AC1), with passwords hashed by PBKDF2 (AC-02) and every route tested with missing, forged,
   expired and someone else's token (AC-04).
2. The human check with Cloudflare Turnstile where AC1.12 asks for it.
3. Emails through the email service: confirmation, reset and "address in use", with the limits
   of AC1.9 and the links of AC1.17.
4. Usernames and player icons (AC2): the pictures of `player-icons/`, animals from
   game-icons.net with the folder's licence file (AC2.5, Q132.5), the colours and their contrast check, and the change limits.
5. Players online (AC3) and the privacy notice page (AC4).
6. The screens, designed by Claude as they are built (D12) in the game's look of 08: signup,
   login, forgotten password, account settings, the privacy notice, and the players online and
   the player's own name and icon in the lobby.

## Required scenarios

- `harness/scenarios/accounts.yaml`: every scenario (AC1) but three that need saved games or
  leaving a match, which come in 13 (Q132.4).
- `harness/scenarios/usernames-and-icons.yaml`: every scenario (AC2).
- `harness/scenarios/players-online.yaml`: every scenario (AC3, AC4) but the one of a player who
  left their match, which comes in 13 (Q132.4).
- `harness/scenarios/screens.yaml`: the account screens and the expired link (UI3.1).

**Measured from this phase:** budget `emails-per-day` (the per-account and per-address limits
and the site-wide cap of 90, Q132.3).

## What the owner can try

On the live site: sign up from a guest account, confirm the address from the email, log out and
in again, reset a forgotten password, change the username and the icon, see the players online,
and delete the account.

## Known gaps

- Deleting an account, or a guest logging out, does not yet count as leaving a running match
  (SV4.5): leaving comes in 13. Until then the seat stays and its turns run out (TL3.1).
- The screens "Log out" (for a guest) and "Delete account" already say that the player leaves every
  match they are in. Until 13 that is true of the room they wait in only.
- The site-wide cap on chat messages (RM7.5) comes in 14.

## Waiting for the owner

Settled at the start of the phase: see the section of the same name near the end of this file.

## Exit criteria

Everything in `kit/process/plan.md` "What every phase must meet", and:

- No log line, response or view holds a token, password or email address other than to its owner
  (AC-03), checked by the route tests.

## For the owner's approval

- approved (2026-12-23). Q132.6 (**hard to undo**): a migration adds a table of logins, filled from today's guests, and
  the phase's other account tables and columns; nothing is removed. Option: wipe the live data.
  Shows up as today's guests staying logged in.
- approved (2026-12-23). Q132.8 and Q132.9 (**hard to undo**): two new Durable Object classes, one that hashes passwords
  (the Free plan gives a Worker only 10 ms of processor time) and one that keeps the list of
  players online. Options: a weaker hash or the paid plan; asking the server every few seconds.
  Shows up in login and in the lobby.
- approved (2026-12-23). Q132.4 (protected, WF-04; TE-04: moves requirements to a later phase): `harness/required.yaml`
  gives four scenarios phase 13 in place of 11, because they need saved games or leaving a match,
  which 13 builds. Option: build leaving a match now. Shows up in the harness report.
- approved (2026-12-23). Q132.1: emails go through Brevo's free plan (300 a day). Options: Resend, Mailjet, Cloudflare.
  Players see a sender address of Brevo's own and may find the email in spam.
- approved (2026-12-23). Q132.2: Claude makes the Turnstile widget itself; the owner has steps only if that fails.
- approved (2026-12-23). Q132.3: the site-wide cap of 90 emails a day is built now, not in 14. Option: move its scenario.
- approved (2026-12-23). Q132.5: the icon pictures come from game-icons.net, as the spec says, and are not drawn for this
  phase. Option: change the spec. Shows up in every player icon and in the picture credits.
- approved (2026-12-23). Q132.7, Q132.10 to Q132.16: which refusal a lost login gets, time and stand-in services in the
  tests, tokens in emailed links, the logged-out lobby, the contact address as a Worker secret,
  the order of checks, and the daily cleanup's timer. Options in Q132.

- approved (2026-12-23). Q133.1 and Q133.2 (part of the migration of Q132.6, **hard to undo**): a logged-out guest account
  keeps its last day of use, so it is deleted after 90 days as the spec says, and a guest's token
  code is still also written to the old column, so the previous version would still know the guests.
  Going back to it is no longer one quick command: Cloudflare refuses that once this phase's new
  Durable Object classes (Q132.8, Q132.9) are live. It takes a new deploy of the old code, prepared
  and tried out in advance ("The way back" under Progress); registered users who logged in again could
  not get in until the new version returns, and nothing is lost. Options: delete such an account at
  once; leave the old column meaningless. A guest made
  in the moments between the migration and the new version going live stays logged in, and is deleted
  after 90 days without use like any other: the new version gives them the missing login by itself
  (migration `0008_missing_logins.sql`). Option: a statement run by hand after the deploy.
- approved (2026-12-23). `tools/harness/` (protected, WF-04): the site driver handles logging out, unused days, registered
  and logged-out accounts, forged and other players' tokens, malformed messages and who is away,
  and `wait` moves the stored times back (Q132.10, Q133.3). No check was loosened. Shows up as more
  scenarios running in the harness report.
- approved (2026-12-23). Q134.1: the browser asks the Worker for the Turnstile site key with one small request, the first
  time a check is needed. Option: build the key into the page. Shows up as one more request in a
  visit that makes a guest or a room (budget 10).
- approved (2026-12-23). Q134.2: the check opens as a panel under the lobby after the button is pressed, with a Cancel
  button, and a new guest who creates a room passes it twice. Option: a check always visible in the
  form. Shows up in the lobby.
- approved (2026-12-23). Q135: a match nobody is in, whose clock stood still for a long time (after a long outage), catches
  up on its missed turns 20 at a time with 5 seconds between, or all at once when a player opens it.
  Option: always all at once, which made the site stand still. Players see the match as it stands now.
- approved (2026-12-23). Q136: the suggested first name has three words from three lists of 32; the lobby asks the Worker for
  it when a visitor opens the site. Option: make it in the browser, which cannot know whether it is
  free. Shows up in the username field, and as one more request per new player's visit (budget 10).
- approved (2026-12-23). Q137.1 and Q137.2 (**hard to undo**, with the class of Q132.8): Cloudflare takes at most 100,000
  steps of password hashing in one call, so the 600,000 steps are six calls in a row; stored
  passwords keep that form. Option: 100,000 steps only, which is weaker. Shows up as a login that
  takes about half a second.
- approved (2026-12-23). Q137.3 (part of the migration of Q132.6, **hard to undo**): columns for the address and the password,
  and a table of failed logins, which holds no typed name or address in plain form.
- approved (2026-12-23). Q137.4: failed logins count per account, by username and address together, as AC1.13 says. Someone
  who guesses both a username and its address could learn that they belong together. Option: count
  each typed name on its own, which gives more tries without the human check.
- approved (2026-12-23). Q137.5: a registered user who signs up again gets a new reason code, `already_registered`, added to
  `harness/HARNESS.md`. Option: answer with an existing code that does not fit.
- approved (2026-12-23). `tools/harness/` (protected, WF-04): the site driver signs up, logs in, and sets and reads
  addresses, passwords and failed logins. No check was loosened. Shows up as more scenarios running.
- approved (2026-12-23). Q138.1 (part of the migration of Q132.6, **hard to undo**): a table with one row per email sent, which
  holds a one-way hash of the address, and a table of emailed links, which holds the address and a
  one-way hash of the link. Option: counters in place of rows.
- approved (2026-12-23). Q138.2: a new reason code, `email_not_sent`, added to `harness/HARNESS.md`: a player who asks for the
  confirmation link again is told when the email could not go out. Signup still succeeds without a
  word. Option: say nothing.
- approved (2026-12-23). Q138.3: once the site has sent its 90 emails of a day, new signups are refused until 00:00 UTC, as
  AC1.9 says. Option: sign up without the email, which needs a change of the spec.
- approved (2026-12-23). Q138.4 to Q138.7: which limit is named when two are reached, asking for a link with nothing to
  confirm, opening the link in any browser, and an email without the username. Options in Q138.
- approved (2026-12-23). `tools/harness/` and `tools/stand-ins/` (protected, WF-04): the stand-in records emails in place of
  Brevo; the site driver reads them, confirms addresses and sets the counts of emails; a rejected step
  may not change the emails or links either; the driver empties and compares its tables in one
  request each, which makes the harness run faster. `emails-per-day` is named as measured by the
  server tests. No check was loosened.
- approved (2026-12-23). Q139.1 (part of the migration of Q132.6, **hard to undo**): two columns for a changed address that
  waits to be confirmed. Option: a table of its own.
- approved (2026-12-23). Q139.2 to Q139.5: the old address logs in until the new one is confirmed; a change whose email cannot
  be sent is refused; a reset link goes to the address as it was confirmed, and goes on working for its
  hour if the address changes meanwhile. Options in Q139.
- approved (2026-12-23). Q139.6 to Q139.8: a reset or a deletion also closes the account's open matches in other browsers; how
  the server answers a deletion; the daily cleanup runs at 00:10 UTC. Options in Q139.
- approved (2026-12-23). `tools/harness/` (protected, WF-04): the site driver asks for and uses reset links, changes addresses,
  deletes accounts, runs the daily cleanup, checks passwords and knows the screen `link_expired` from
  the server's answer; its account steps moved to a file of their own. No check was loosened. Shows
  up as more scenarios running.
- approved (2026-12-23). Protected files for the human check (WF-04), none of which loosens a check: `tools/harness/` (the
  site driver sends or leaves out the human check and starts the stand-in service);
  `vitest.config.ts`, `playwright.config.ts` and `e2e/SCALED_CLOCK_SERVER.ts` (the server and
  browser tests use the stand-in in place of Cloudflare); `kit.json` (the stand-in's files become
  protected too).
- approved (2026-12-23). Q140 (protected, WF-04): the `check` script in `package.json` runs the steps that only read files at
  the same time, joined with ` + `, and names `lint:code`, `lint:format`, `typegen` and `types` in
  place of `lint` and `typecheck`, which stay for use by hand. `tools/check/checkTool.ts` runs such a
  group and fails when any step in it fails; `tools/harness/` and `tools/simulator/` leave out work
  done twice. No step, count, scenario or limit changes. Option: leave the check at 4.9 of its 5
  minutes. Shows up in the time of `npm run check`.
- approved (2026-12-23). Q141.1 (part of the migration of Q132.6, **hard to undo**): a column with each account's icon, filled
  with a random one for today's accounts, and a table with the times of username and icon changes, kept
  for 7 days. Option: counters, which cannot tell what happened in "any 7 days".
- approved (2026-12-23). Q141.2: the 32 animals chosen from game-icons.net, by four artists, with the black background taken
  off. Option: other animals. Shows up in every player icon once item 6.2 draws them.
- approved (2026-12-23). Q141.6 (`harness/HARNESS.md`, `tools/harness/`): a raw message to the site gets the protocol version
  and the player's token, so that it is refused for the fault the scenario is about. Option: rewrite
  the scenario. Shows up as one more username scenario passing.
- approved (2026-12-23). Q141.3 to Q141.5: choosing the icon one already has is not counted; how a room tells two players of
  one name apart; the form of a colour in a message. Options in Q141.
- approved (2026-12-23). `tools/harness/` (protected, WF-04): the site driver changes usernames and icons, sets and reads them
  and their counts, and a rejected step may not change the list of changes either. No check was
  loosened. Shows up as more scenarios running.
- approved (2026-12-23). Q142.1 (**hard to undo**, with the classes of Q132.9): one Durable Object for the whole site keeps the
  list of players online; it stores nothing. Option: asking the server every few seconds. Shows up in
  the lobby once item 6.2 draws the list.
- approved (2026-12-23). Q142.2 to Q142.7: a tab whose login ended goes on showing the list as a visitor's; a token that is no
  login gets the list and is not refused; the list is ordered by name; a failed update of the list does
  not fail the player's own change; the estimated cost in awake time. Options in Q142.
- approved (2026-12-23). `tools/harness/` (protected, WF-04): the site driver opens the site in browser tabs over the real
  connection, and `then.online` is the list a visitor receives, which every open tab must show too. It
  was put together from the rooms' connections before. No check was loosened. Shows up as more
  scenarios running.
- approved (2026-12-23). Q143.1 (`harness/spec/screens.md`, UI2.10): the game menu also holds "Sign up", for guests only.
  Option: sign up only from the lobby and the waiting room. Shows up in the game menu.
- approved (2026-12-23). Q143.2 to Q143.6: the link in the confirmation email opens a screen with a button; a guest who sets a
  new password with an emailed link is warned and then logged out of the guest account; each account
  screen has its own address; the human check shows at a login only when the server asks for it; the
  screen after signup does not tell when the email could not be sent. Options in Q143.
- approved (2026-12-23). `tools/harness/` (protected, WF-04): the site driver opens the site for a player who is not logged in
  and reads the screen `login` from the server's answer to a visitor (Q132.13). It looked at nothing
  before. No check was loosened. Shows up as one more scenario of the screens running.
- approved (2026-12-23). Q144.1 (`harness/spec/screens.md`, UI2.10): the game menu also holds "Account settings", so a player
  can change their name or log out during a match. Option: only outside a match. Shows up in the game
  menu.
- approved (2026-12-23). Q144.2 to Q144.6: a registered user sees their own address and whether it is confirmed; logging out
  takes a second screen; colours that are too alike are refused on saving; the players online stand
  beside the lobby; on smaller screens a tribe's status moves below the player's name to make room for
  the icon. Options in Q144.
- approved (2026-12-23). Q145.1 and Q145.2 (`harness/spec/accounts.md`, AC4.1): the privacy notice also names the times of
  username and icon changes, kept for 7 days, and says that what has run out can stay up to two days
  longer. Option for the second: clean up more often. Shows up in the privacy notice.
- approved (2026-12-23). Q145.3: the privacy notice is a page of its own at `/privacy/`, opened in a new tab. Option: a screen
  of the game page.
- approved (2026-12-23). `.size-limit.js` and `e2e/STAND_IN_VARS.ts` (protected, WF-04): the client build has two pages now, so
  the size check names the game's page in place of taking the first one it finds; the local server of
  the browser tests gets a made-up contact address. No limit changes.
- approved (2026-12-23). Q146: the Turnstile widget `dawn-of-man` is made in the project's Cloudflare account, its secret is on
  the live Worker, and `wrangler.jsonc` names its public site key and the four new secrets, so a deploy
  without one of them stops. Shows up in the human check on the live site.

- approved (2026-12-23). Q147: a match tab whose login has ended goes to the lobby as a visitor, at once or, when it was
  asleep or offline at that moment, after its third failed try to reconnect. Before, it tried again
  every 30 seconds without end. Option: ask the site only once. Shows up when a player logs out in
  another tab or resets the password.
- approved (2026-12-23). `tools/check/playerIconPictures.test.ts` (new, protected, WF-04): a check that every player icon has
  its picture file, that each file holds one drawn shape and nothing else, and that the licence file
  names each picture once under its artist (Q141.2). It loosens nothing. Option: no check. Shows up
  only when a picture or its credit is missing.

## Waiting for the owner

**Tried on the live site by the owner (2026-12-23): "Everything works correctly".** The human check is made to stop
automation, so these are first tried by the owner, at https://dawn-of-man.dawnofman.workers.dev in
your own browser. Tell Claude which step fails and what the screen says.

- [x] 1. In a private window, press "Create room". Pass the human check (tick the box if one appears;
      it can come twice). The room opens with a code, and your name shows under "Players online".
- [x] 2. In that window, sign up (from the lobby, "Sign up") with a username, a real address of yours
      that has no account yet, and a password.
- [x] 3. The confirmation email arrives (look in spam too). Before clicking, hover over its link: it
      must start with `https://dawn-of-man.dawnofman.workers.dev`, not a tracking address of Brevo's.
      If it does not, turn off link tracking in Brevo and tell Claude.
- [x] 4. Open the link and press the button to confirm the address.
- [x] 5. Log out, then log in again with the username or the address and the password.
- [ ] 6. Log out, choose "Log in", then "Forgotten password", enter the address, open the emailed link
      (check its address as in step 3), set a new password and log in with it.
- [ ] 7. Optional: in "Account settings", change the username and the icon, and delete the account.

**What the live records show (read 2026-12-23, 17:41 UTC):** one registered account with a confirmed
address, one email sent and two password hashes, which fits a signup and one login. A password reset
would have sent a second email, so step 6 has probably not been tried and stays open, as does the
optional step 7. The live processor time of a hash and the awake time of `PlayersOnline` are in
Q137.2 and Q142.7.

**In place (2026-12-23):** `EMAIL_API_KEY`, `EMAIL_SENDER_ADDRESS` and `CONTACT_ADDRESS` are set on the
live Worker (names checked, not values). The owner says that Brevo
shows the sender as verified and no activation warning (2026-12-23), so nothing is open here.

Written by the starter (2026-12-23). Nothing here stops the building: every item is built and
tested with stand-ins (Q132.11). Items 1 and 2 are needed before the phase deploys. Set secrets in a
terminal of your own in `D:\03. Code\DawnOfMan`, not at Claude Code's `!` prompt, since the command
asks for the value. Never paste a value into the chat or a file: the repository is public.

1. [x] **An email service account (Brevo), its API key and a sending address**, as the Worker
   secrets `EMAIL_API_KEY` and `EMAIL_SENDER_ADDRESS` (AC1.4, AC1.7, Q132.1).
   1. Open https://www.brevo.com, choose the free sign-up and register with the project's own
      Google account's address. Confirm the address and fill in the profile Brevo asks for. Stay on
      the Free plan; no credit card is needed.
   2. If Brevo says the account must be approved before it can send, ask for it, describing the
      use: "Transactional emails only: address confirmation and password reset for a small
      browser game, under 90 a day."
   3. Open https://account.brevo.com/senders. If the project's address is not listed as verified,
      add it as a sender with the name `Dawn of Man` and enter the 6-digit code Brevo emails to
      it. No domain is needed: skip any offer to authenticate one.
   4. In the account menu, Security, Authorized IPs: make sure that blocking unknown IP addresses
      is off. The site calls Brevo from Cloudflare's changing addresses.
   5. In the settings' API keys page, API keys tab, choose "Generate a new API key", name it
      `dawn-of-man` and copy it. Brevo shows it only once; keep it in your password manager.
   6. Run `npx wrangler secret put EMAIL_API_KEY`, paste the key and press Enter.
   7. Run `npx wrangler secret put EMAIL_SENDER_ADDRESS`, type the address of step 3 and press
      Enter.

   Claude checks: `npx wrangler secret list` names `EMAIL_API_KEY` and `EMAIL_SENDER_ADDRESS` (it
   never shows a value). That shows they exist, not that Brevo accepts them: the owner says that
   Brevo shows the sender as verified and the account as allowed to send, and the deployer's
   live signup is the real test.
2. [x] **The contact address of the privacy notice**, as the Worker secret `CONTACT_ADDRESS`
   (AC4.1, Q132.14). Everyone who opens the page can read it, so choose an address you are willing
   to publish; the project's Google address will do.
   1. Run `npx wrangler secret put CONTACT_ADDRESS`, type the address and press Enter.

   Claude checks: `npx wrangler secret list` names `CONTACT_ADDRESS`.
3. [x] **Not needed** (2026-12-23): Claude made it (Q146). **A Cloudflare Turnstile site, only if
   Claude cannot make it** (AC1.12, Q132.2). Nothing to do
   now: Claude makes it in item 7 with the login already on this computer, and marks this item "not
   needed" then. If that fails, Claude says so here, and the steps are:
   1. In the Cloudflare dashboard, signed in with the project's Google account, open Turnstile and
      choose to add a widget.
   2. Name `dawn-of-man`; hostname `dawn-of-man.dawnofman.workers.dev`; region World (not China);
      mode Managed; pre-clearance off. Create it.
   3. Tell Claude the site key. It is public, and Claude puts it into `wrangler.jsonc`.
   4. Run `npx wrangler secret put TURNSTILE_SECRET_KEY`, paste the secret key and press Enter.

   Claude checks: `npx wrangler turnstile widget list` shows the widget with its hostname, and
   `npx wrangler secret list` names `TURNSTILE_SECRET_KEY`.

## Progress

Written by the starter (2026-12-23). Weekly usage at start: 36% (this week allows twice the usual
usage). At the end: 48% shown, so 12 points used, recorded as 24 % (36 → 60) in
`phase-statistics.md`, doubled as in phase 09.

For every builder: read Q132 (`open-questions.md`) first; it settles this phase's open points. The
rules are `harness/spec/accounts.md`; the reason codes are in `harness/HARNESS.md`, most of them not
yet in `src/shared/REASON_CODES.ts` or `src/client/REASON_TEXTS.ts`. Everything up to item 6 is built and
tested without the owner's items; only item 7 uses the live services.
Code to reuse: `src/server/serveSite.ts` and `handleSiteIntent.ts` (one route, `POST /api/site`,
intents by `type`), `findAccount.ts`, `makeGuest.ts`, `isValidUsername.ts`, `newSessionToken.ts`,
`sha256Hex.ts`, `randomHex.ts`, `rejectedMessage.ts`, `hasSiteSecret.ts` (constant-time compare),
`siteViewOf.ts`; `src/shared/SITE_INTENT_SCHEMA.ts`, `SITE_REPLY_SCHEMA.ts`, `SiteView.ts`;
`src/client/SiteStore.ts`, `SiteScreen.tsx`, `Lobby.tsx`. The site driver is `tools/harness/`
(`SITE_DRIVER.ts`, `seedSiteGiven.ts`, `runSiteStep.ts`, `accountsForThen.ts`, `onlineForThen.ts`,
`screensForThen.ts`; how it works is Q39). It is protected (WF-04): each change gets its line under
For the owner's approval, and so do `playwright.config.ts`, `vitest.config.ts` and
`harness/required.yaml`. Raise `PROTOCOL_VERSION` to 11 once in this phase, with the first change
of a message (AR-10). Never log or answer with a token, password or address other than to its owner
(AC-03): each route item tests it, with a missing, forged, expired and someone else's token and
malformed input (AC-04). The driver reports a rejected step that changes `accounts` or `rooms`
(`siteTables.ts`); a failed login writes, so its count stays out of those two tables.
Order: 1, 2.1, 2.2, 3.1, 3.2, 3.3, 4, 5, then 6.1 to 6.3, then 7. Items 4 and 5 need only 1.

- [x] **1 Logins, their end and the database** (large). AC1.1, AC1.14, the token half of AC-04.
  Migration `0003` with the logins table and its fill (Q132.6); `findAccount` reads the login, notes
  the last use at most once a day and refuses one out of time; the token becomes optional in the
  site intents, with `not_logged_in` and `invalid_token` (Q132.7); `connectToRoom.ts` uses the same
  lookup. Intent `log_out`: ends that login only; a guest leaves the room they wait in and their
  login is gone for good; a registered user keeps their seat, as if the connection closed (close
  that login's room connection). The harness: `wait` moves stored times back (Q132.10),
  `given.accounts` `registered`, `logged_in`, `days_unused`, the step `log_out`, `token: forged` and
  `other`, `raw`, and `match.away` in `then.rooms` (the seats are drawn at random, Q39.3, while the
  scenario counts them in the order of `players`, Q22: map by name). `SITE_SERVER.startFresh` must
  empty every new table.
  Done (2026-12-23). Migration `0003_logins.sql`; `findLogin.ts` is the one lookup of a token (site
  intents and room connections); `logOut.ts`, `leaveWaitingRoom.ts`, `Room.endLogin`; protocol 11.
  Differs: `findAccount` finds by id only, and a logged-out guest account keeps its last use in
  `accounts.last_used_at` (Q133.1). The scenarios with `password`, `change_username`, `log_in` or
  other later steps cannot run yet; the same situations run in `findLogin.test.ts` and
  `logOut.test.ts`.
  For later items:
  - The harness's `wait` moves back every column whose name ends in `_at`, in every table, and
    each scenario starts by emptying every table: name a new time column `..._at`, never a column
    that is not a time, and give a table that points to `accounts` `ON DELETE CASCADE` (`logins`
    has it, so deleting an account ends its logins).
  - 2.2: `open_site` without a token is refused with `not_logged_in` until the item changes it.
  - 3.1: a new login is a row in `logins` with `endOfUtcDay(now)`; `accounts.token_hash` is NOT NULL
    and UNIQUE, so signing up directly must fill it too (Q133.2). `given.accounts` handles
    `registered`, `logged_in` and `days_unused`; with `password` added, "A registered user who logs
    out keeps their seat" can run. A step's `as` defaults to its `username`.
  - 3.3: `leaveWaitingRoom(db, account)` gives the statements for a batch. The cleanup finds guests
    out of time by `logins_by_last_use` and, once logged out, by `logged_out_guests_by_last_use`.
  - 5 and 6.2: the reply to `log_out` is `logged_out`, and `SiteStore` then forgets the token; no
    button sends it yet. A room closes the connections of an ended login with code 4001. The same
    browser's other tabs notice a logout since R2 (Q147).
- [x] **2.1 The human check** (large). AC1.12, for `make_guest` and `create_room` (RM1.2), ready for
  the later intents. A server function that asks Turnstile's `siteverify`, the address from an
  optional setting (Q132.11), the secret `TURNSTILE_SECRET_KEY`; `human_check_failed` when the token
  is missing, refused or the check cannot be reached. The stand-in server for the harness, the
  server tests and the browser tests (one file, used by all three; item 3.2 adds emails to it), and
  the driver's `human_check: false`. In the client, one component that loads Turnstile's script only
  when a form needs it (FE-09; `initial-download` is 200 KB), hands out a fresh token per request
  (each works once: a new guest who creates a room needs two), and reaches the keyboard and axe
  checks. Local runs use Cloudflare's test keys (site key `1x00000000000000000000AA`).
  Done (2026-12-23). `passesHumanCheck.ts` asks Turnstile; `GET /api/human-check` gives the browser
  the site key and the script's address (Q134). In the client `HumanCheckDesk.ask()` opens
  `HumanCheckPanel` under the current screen and gives one fresh token. The stand-in is
  `tools/stand-ins/`. Seen to work once with Cloudflare's own script and test keys on `npm run dev`.
  For later items:
  - Every intent with the check has the optional field `humanCheck` (`HUMAN_CHECK_ENTRY`); the
    server calls `passesHumanCheck(env, intent.humanCheck)` after the fields' own rules and before
    what is taken (Q132.15). In `SiteStore`, `passHumanCheck()` gives the token, or null when the
    check failed (the notice is then shown) or the player cancelled.
  - 3.1 and later: a site step takes `human_check` with `...HUMAN_CHECK` in `SITE_STEP_SCHEMA.ts` and
    sends `humanCheckField(step.human_check)`. In server tests `sendAs` sends a passing check; give
    `humanCheck: undefined` for none and `"refused"` for one that is refused.
  - 3.2: add the emails to `startStandInServices.ts` and their address to its `settings`; add the
    same setting to `e2e/STAND_IN_VARS.ts`. The harness and the server tests take a free port, the
    browser tests 8791.
  - 6.1: a guest can sign up during a match: check that the panel shows over the game screen, whose
    layout is fixed (`.match` in `SiteScreens.module.css`, as `.notice` does it).
  - 6.1 and later browser tests: the stand-in passes by itself; set `window.humanCheckStandIn` to
    `asks_to_tick`, `is_refused` or `breaks` for the rest (`e2e/humanCheck.spec.ts`).
  - 7: `TURNSTILE_SITE_KEY` goes under `vars` in `wrangler.jsonc`. Until it and the secret are set
    on the live site, nobody can make a guest or a room there. `npm run dev` overrides both with
    the test keys.
  - A browser test started right after the local server can time out while old local rooms play
    their overdue time-outs (C1): the Worker did not answer for some 15 seconds.
- [x] **2.2 The guest's first name** (small). AC1.2: the username field is prefilled with a random
  free name of at most 20 characters, such as "Swift River Hunter". The Worker makes it and checks
  that it is free, in the answer to `open_site` without a token. Server tests for its form
  (`isValidUsername`), its length and a taken name.
  Done (2026-12-23), Q136. `open_site` without a token answers `visitor_view` with
  `suggestedUsername` (`suggestUsername.ts`); a missing token on any other intent is still
  `not_logged_in`.
  For later items:
  - 5: what a logged-out visitor sees of the players online can join `visitor_view`. The site
    driver does not send `open_site` without a token yet, and its `SITE_REPLY_SCHEMA.ts` does not
    know `visitor_view`.
  - 6.2: after a `log_out` in the browser, call `SiteStore.refresh()` or go through `runAction`, so
    that a new name is fetched; forgetting the login clears the old one.
- [x] **3.1 Passwords, signup and login** (large). AC1.3, AC1.5, AC1.6, AC1.13. The hashing Durable
  Object (Q132.8, DO-02: it needs no storage), measured locally first: does the runtime take
  600,000 iterations in one call? Addresses: validity (AC1.3) and the form two addresses are
  compared in (AC1.11), pure functions with unit tests. Intents `sign_up` (guest or logged out; the
  username may change without counting) and `log_in` (username or address; the first account that
  entered an address while none confirmed it). Failed logins per typed name or address, whether an
  account has it or not, for 15 minutes; the human check after 3. The driver's `given.accounts`
  `email`, `email_confirmed`, `password`, `failed_logins`. The email itself comes in 3.2: signup
  succeeds without it (AC1.4 allows an email that cannot be sent).
  Done (2026-12-23), Q137. `signUp.ts`, `logIn.ts`, the Durable Object `PasswordHasher` and migration
  `0004_passwords_and_addresses.sql`. Differs: failed logins count per account, not per typed name
  (AC1.13, Q137.4), and signing up twice is `already_registered`. The scenarios of signup that check
  emails wait for 3.2; `username_changes` for 4.
  For later items:
  - 3.2: the address is in `accounts.email` as typed and in `email_key` in the form addresses are
    compared in (`emailKeyOf.ts`; `isValidEmail.ts` checks it). A unique index allows one confirmed
    account per `email_key`. `signUp.ts` sends no email yet: a guest's signup answers `site_view`, a
    direct one `logged_in` with the token. A server test signs up with `testing/signUpAs.ts`.
  - 3.3: hash with `env.PASSWORD_HASHERS.getByName(account.id).hash(password)`, compare with
    `.matches(password, storedHash)`; never hash in the Worker. Failed logins are rows of
    `failed_logins` with the subject `account:<id>` or `typed:<hash>`: a reset and a deletion must
    delete the account's, and the cleanup finds old ones by `failed_logins_by_time`. A login starts
    only if the password hash is still the one compared. The driver does not read
    `then.accounts.password` yet; `tools/harness/givenPasswordHash.ts` makes the given ones.
  - 5: the class of the players online can join the migration tag `v2` in `wrangler.jsonc`, as long as
    the phase has not deployed.
  - 6.1: `log_in` takes one field, `usernameOrEmail`. Send it without `humanCheck` first; on
    `human_check_failed` ask for the check and send it again. `SiteStore` keeps the token of
    `logged_in`, but has no methods to sign up or log in yet.
  - Every later item: `npm run check` took 4.7 of its 5 minutes here (3.7 at the end of phase 10); the
    harness run is 2 of them. Each signup and login in a test costs about half a second, so make a
    registered account through the database where the password does not matter.
  - 7: whether the live site allows the processor time of a hash on the Free plan is not proven
    (Q137.2): look at the first live login before the phase counts as deployed.
- [x] **3.2 Emails, their limits and confirming** (large). AC1.4, AC1.8, AC1.9, AC1.11, AC1.17. One
  file that calls Brevo (Q132.1), with `EMAIL_API_KEY`, `EMAIL_SENDER_ADDRESS` and the optional
  address setting; emails `confirm` and `in_use` in plain words, with a link built from the site's
  own address and the token after `#` (Q132.12). Counts per account, per address (kept as a hash, so
  it outlives the account) and for the site (Q132.3), per UTC day, taken before sending in one
  guarded write and given back when sending fails; budget `emails-per-day` measured by server
  tests. Intents `resend_confirmation` and `confirm_email`; the first to confirm takes the address
  from the others. `then.emails`, `emails_today`, `given.today.emails`, links in the driver.
  Done (2026-12-23), Q138. `reserveEmail.ts` takes a place under the three limits, `sendConfirmation.ts`
  sends and then stores the link, `releaseEmail.ts` gives the place back; migration
  `0005_emails.sql`; settings `EMAIL_API_KEY`, `EMAIL_SENDER_ADDRESS`, optional
  `EMAIL_SERVICE_ADDRESS`. The scenarios that also need `change_email`, `request_reset` or
  `delete_account` wait for 3.3, where the screen `link_expired` belongs too: until then "A
  confirmation link older than 24 hours opens the link expired screen" fails only on `screen`.
  For later items:
  - 3.3: `reserveEmail(db, accountId, email)` first, then send with `sendEmail` (add `reset` to
    `EmailKind.ts` and `EMAIL_TEXTS.ts`, and to `KINDS` in `tools/harness/noteSentEmails.ts`), then
    store the link. `email_links` holds one row per account and kind (`confirm`, `reset`) with the
    address it is for, so a newer link replaces the older one and deleting the account ends both.
    `confirmEmail.ts` already sets the account's address to the link's, so a changed address needs only
    a place for the pending one, which confirming must clear, there and on other accounts that
    entered it (AC1.11); `resendConfirmation.ts` must then send to the pending address.
    `sent_emails` does not point to `accounts`, so the count of an address outlives the account. The
    cleanup finds old rows by `sent_emails_by_day` and `email_links_by_expiry`.
  - 3.3 and later server tests: `testing/registeredToken.ts` makes a registered account with an address
    and without a password hash (no half second); `testing/emailsTo.ts` reads what the stand-in
    received. An address that starts with `undeliverable` is refused by the stand-in. An address gets
    only 3 emails in a test file: give each test its own.
  - 3.3 and later: a driver query costs about 25 ms; `queryRowsTogether.ts` sends several as one.
  - 6.1: the link is `<site>/#confirm=<token>`; send the token as `confirm_email` with `linkToken`, no
    login needed; the answer is `email_confirmed` or `link_expired`. The email "in use" links to the
    site itself. Browser tests read the emails at `/emails` of the stand-in. The site view does not
    say yet which address an account has, or whether it is confirmed: 6.1 and 6.2 need it.
  - 7: look at the first live email: whether Brevo replaces the link with a tracking address of its
    own, and if so turn that off in Brevo's settings. `npm run dev` sends no emails.
- [x] **3.3 Reset, changing the address, deleting, cleanup** (large). AC1.7, AC1.10, AC1.15, AC1.16.
  Intents `request_reset`, `reset_password`, `change_email`, `delete_account`; deleting frees the
  name, ends logins and links, and leaves the room the account waits in; a running match keeps the
  seat until 13 (known gaps). Rooms and saved rows must cope with an account that no longer
  exists. The daily cleanup by a Cron Trigger (Q132.16): guests out of time, and old logins, links,
  failed logins and counts, by index (D1-04). The step `run_daily_cleanup`; the screen
  `link_expired`.
  Done (2026-12-23), Q139. `requestReset.ts`, `resetPassword.ts`, `changeEmail.ts`, `deleteAccount.ts`,
  `runDailyCleanup.ts` (the Worker's `scheduled`), migration `0006_pending_addresses.sql`. Every
  scenario of this item passes, and so does "An expired emailed link shows its own message", but for
  the one that needs 13 (Q132.4). Fixed on the way: an account deleted while its request was under
  way could still create or join a room. Q133.2's guests without a login row were not found by the
  cleanup (fixed with R4).
  For later items:
  - 4: a new table that points to `accounts` needs `ON DELETE CASCADE`; `deleteAccounts.ts` deletes
    for both a player and the cleanup, and old rows of changes can go in `runDailyCleanup.ts`.
  - 5: `closeRoomConnections.ts` closes an account's connections at a logout, reset or deletion; the
    list of players online must hear of the same three, and of the cleanup.
  - 6.1: the link is `<site>/#reset=<token>`; send `reset_password` with `linkToken` and `password`, no
    login needed. The answer is `logged_in`, `password_invalid` (the link still works) or
    `link_expired`. `request_reset` answers `reset_requested`.
  - 6.2: `change_email` answers `site_view`, which does not show the address, whether it is confirmed or
    `accounts.pending_email` yet. `delete_account` answers `logged_out`.
  - 13: `deleteAccounts.ts` leaves a running match alone; leaving it belongs there.
  - Server tests: `testing/givePassword.ts` gives an account a password that costs no time to compare;
    `testing/linkTokensTo.ts` reads both kinds of links. All test files share the stand-in's
    mailbox, so an address must be used in one file only.
- [x] **4 Usernames and player icons** (large). AC2.1 to AC2.6. Intents `change_username` and
  `change_icon` with their checks in the spec's order; changes kept with their time, 4 in 7 days and
  10 in 24 hours. `public/player-icons/`: a set of animals from https://github.com/game-icons/icons
  (Q132.5; `wolf-head` and `bear-head` among them), each checked for its artist, and the licence file
  that names them; the list of pictures is one constant, checked against the folder by a test. The
  contrast check (3:1) is one pure function in `src/shared/`. A new account gets a random icon that
  passes; today's guests get one in the migration. The icon joins the username in `rooms.players`, so
  a match shows the one of joining (AC2.3), and in the site, room and player views. The driver's
  `icon`, `icon_changes`, `username_changes`.
  Done (2026-12-23), Q141. `changeUsername.ts` and `changeIcon.ts` share `changeProfile.ts`; migration
  `0007_player_icons_and_changes.sql`; 32 pictures. Differs: icons are in the site view and the room
  view, not in the player view of a match, which holds no usernames either: the game screen takes
  both from the room view, in the order of the seats. No screen shows an icon yet (6.2). "Outside a
  match the current username shows" waits for the players online (5).
  The full check took 3.74 minutes before the browser test and 4.07 at the end.
  For later items:
  - Before local browser tests, run `npm run db:migrate:local` when a migration is new: without it the
    lobby cannot make a guest and the test waits until its time is up.
  - 5: `StoredAccount` has `icon`; `PLAYER_ICON_SCHEMA` reads one. A username or icon change is done when
    `changeProfile` answers null, which it also does when nothing changed. In the driver,
    `onlineForThen` lists the names the driver keeps, and after `change_username` it keeps the player
    under the old name and the new one, so go by the names in the database.
  - 6.2: `change_username` and `change_icon` answer `site_view`, with `icon` in the view; `SiteStore`
    has no methods for them yet. Colours are sent as `#` and six digits or small letters. The pictures
    are `/player-icons/<picture>.svg`, one black shape on nothing: draw one as a CSS `mask` filled with
    `color` over `background`. `hasEnoughIconContrast` in `src/shared/` is the check of the server.
    `room.players` holds `username`, `icon`, `isYou` and `hasAccepted`; names can repeat. `SiteScreen`
    hands the game screen only the names.
  - 6.3: AC4.1 does not list the times of username and icon changes, stored for up to 8 days: the notice
    and the spec need a line for them. The picture credits are in
    `/player-icons/LICENCE.txt`: Lorc, Delapouite, Caro Asercion and Skoll.
- [x] **5 Players online** (large). AC3.1, AC3.2. The site's one Durable Object with hibernating
  WebSockets (Q132.9, DO-01, DO-02), a connection for every open tab, the token sent as
  `connectToRoom.ts` does it (never in the address). The list holds icon, username and status and
  changes on connect, close, login, logout, a changed name or icon, a deleted account, and when a
  match starts or closes. The browser's side belongs in `src/hosts/` with reconnecting like
  `RemoteGameHost`. No message from the client but the connect (DO-05); check
  `worker-requests-per-visit` (10). The driver's `open_site` with `tab`, `disconnect` with `tab`, and
  `then.online` for players outside a match.
  Done (2026-12-23), Q142. `PlayersOnline.ts` is the Durable Object, `GET /api/players-online/connect` its
  address; `refreshPlayersOnline.ts` tells it that accounts changed. In the browser `SiteStore` follows
  the list and connects again when the login changes; reconnecting moved out of `RemoteGameHost` into
  `ReconnectingSocket`, which both use. All scenarios of `players-online.yaml` pass but the one of 13
  (Q132.4), and so does "Outside a match the current username shows". A visit takes 8 of its 10
  requests, 2 of them for this connection (a visitor's, then the new guest's). No screen shows the list
  yet (6.2); the browser test `firstPath` reads it from the connection.
  The full check took 3.83 minutes.
  For later items:
  - 6.2: `state.playersOnline` of `SiteStore` holds `username`, `icon` and `status` (`online` or
    `in_a_match`), ordered by name, or null before the first list. After a lost connection it keeps the
    last list. A tab narrower than 1280 pixels does not open the site, so its player is not listed.
  - Every later item: new code that ends a login, or changes an account's username or icon or whether it
    is in a running match, calls `refreshPlayersOnline(env, accountIds)` after the database change (13:
    leaving a match, the end of a room).
  - Only 2 requests of a visit are left: `worker-requests-per-visit` is 10 (6.1, 6.2, 12).
  - The driver: `open_site` and `disconnect` take `tab`; a player of a running room in `given` has the
    site open in tab 1. After `log_in` a scenario needs `open_site` before the player is listed.
  - Browser tests: `WorkerTraffic.siteMessages()` holds the lists a page received, `roomMessages()` only
    the room's messages.
  - 7 and the deployer: compare the awake time of `PlayersOnline` with the estimate of Q142.7.
- [x] **6.1 The account screens** (large). UI3.1, D12: signup, login, forgotten password, setting a new
  password, a confirmed address and `link_expired`, in the look of phase 08 (`src/client/styles`,
  `site.module.css`). The notices of AC1.4 name the spam folder; the guest's warning of Q132.13.
  Browser tests at the three sizes (FE-05, axe, 24 px), with the emails read from the stand-in;
  the screens' code loads lazily (FE-09).
  Done (2026-12-23), Q143. `AccountScreen.tsx` opens one page component per screen, chosen by the part
  of the address after `#` (`accountPageOf.ts`); `AccountSteps.ts` sends the steps through
  `SiteStore.runStep`. "Log in" and "Sign up" are in the lobby, "Sign up" also in the waiting room and
  the game menu for a guest. The scenario "A player who is not logged in sees the account screens to
  sign up or log in" failed in the report although the check was green: the site driver did not look
  at a visitor's screen. It passes now. The account screens' code is 3 KB, gzipped.
  The full check took 4.9 minutes the first time and 3.91 the second, with one scenario more.
  For later items:
  - 6.2: a new account screen is a kind in `AccountPage.ts`, a hash in `ACCOUNT_PAGE_HASHES.ts` and a
    page made of `AccountPanel`, `AccountForm`, `AccountField` and `PasswordField`; its steps go into
    `AccountSteps.ts` with `store.runStep`, which answers true when the server accepted. The panel
    shows the notice of a refusal and the way back by itself.
  - 6.2: `AccountLinks` shows nothing to a registered user: the link to the settings belongs there. The
    screen of an expired confirmation link tells the player to ask for a new link in the account
    settings, so that button must exist. Closing or changing a screen cancels an open human check.
  - 6.2: a guest at `#log-in` is told to log out first; nothing on the site logs out yet.
  - 6.2: in a match the account screens lie over the game screen (`.match > .account`), and the game
    behind is `inert`; the game menu gets `isGuest`.
  - 6.3: the link to the privacy notice belongs in `SignUpPage.tsx`.
  - Browser tests: `e2e/linkEmailedTo.ts` finds the newest emailed link to an address. Go to
    `about:blank` before opening one (FE-13). Each run of `accountScreens` sends 9 emails, and the site
    sends 90 a day, also locally: after some 9 runs in a day signups are refused with `site_daily_cap`
    until 00:00 UTC, or until the rows of `sent_emails` in the local database are deleted.
- [x] **6.2 Account settings, the player's icon and the lobby** (large). Changing the username, icon and
  address, asking for the confirmation again, logging out (a guest is warned first, AC1.14) and
  deleting the account; the player's own name and icon and the players online in the lobby; icons
  beside usernames in the waiting room and the tribes panel.
  Done (2026-12-23), Q144. `AccountSettingsPage.tsx` lists the account and links to a page for each
  change (`#change-username`, `#change-icon`, `#change-email`, `#log-out`, `#delete-account`), all
  opened by `OwnAccountScreen.tsx`. The link is in the lobby, the waiting room and the game menu
  (UI2.10). The site view holds `email` for a registered user, only their own (`readOwnEmail.ts`).
  `PlayerIconImage` draws an icon; `PlayersOnlineList` stands beside the lobby. The sign-up page fits
  1280x720 now, by smaller spacing on screens under 800 pixels high; with a refusal shown above the
  form it still scrolls. A visit still takes 8 of its 10 requests.
  The full check took 3.92 minutes. The account scenarios that do not pass belong to 13 or later.
  For later items:
  - 6.3: the link to the privacy notice belongs in `AccountSettingsPage.tsx`, as well as in
    `SignUpPage.tsx`. Look at the height of both at 1280x720: a browser test checks that signup does
    not scroll.
  - 13: the texts for logging out as a guest and for deleting an account already say that the player
    leaves every match; until 13 the seat stays (known gap). The settings say nothing about it.
  - Browser tests: `chooseUsername` waits for the suggested name before it types; without it a slow
    server mixed the two names. `openLinkEmailedTo` opens an emailed link. Each run of
    `accountSettings` sends 9 emails, 18 with `accountScreens`, of the site's 90 a day.
  - With the many old rooms in `.wrangler/state`, 6 of 18 browser tests failed because the local
    server did not answer for seconds; on a new state folder (`wrangler dev --persist-to`) all 18
    passed. `firstPath` reads `.wrangler/state` and needs the normal folder.
- [x] **6.3 The privacy notice** (small). AC4.1, every point in the spec's order, its own page like the
  rules page (`/rules/`), linked from signup and account settings, with the contact address from the
  Worker (Q132.14) and the picture credits. The browser test the coverage exception of AC4.1 names.
  Done (2026-12-23), Q145. `privacy/index.html` is a second page of the client build
  (`vite.config.ts`), drawn by `PrivacyNotice.tsx`; its texts are in `PRIVACY_NOTICE_TEXTS.ts`.
  `PrivacyNoticeLink` stands under the signup form and the settings; signup still does not scroll at
  1280x720, for a visitor or a guest. `e2e/privacyNotice.spec.ts` is the browser test of the coverage
  exception. The full check took 3.91 minutes.
  For later items:
  - 13 and 14: what they store (saved games, chat, match records, daily counts) and how long is already
    in the notice, word for word from AC4.1. A change there changes `PRIVACY_NOTICE_TEXTS.ts` too.
  - `npm run dev` has no contact address unless `CONTACT_ADDRESS` is in `.dev.vars`: the page then says
    that it could not be loaded.
- [x] **7 The live services** (small). Make the widget (Q132.2): `npx wrangler turnstile widget create
  dawn-of-man --domain dawn-of-man.dawnofman.workers.dev --mode managed --region world --json`,
  from a scratch script that passes the secret on to `wrangler secret put TURNSTILE_SECRET_KEY`
  without printing it and stops when the first command fails (WF-17). The site key goes into
  `wrangler.jsonc`, and the four new secrets into its `secrets.required`, so a deploy without them
  stops. Mark owner item 3 "not needed", or say there what failed. Check owner items 1 and 2.
  For the deployer: sign up on the live site with an address of the project and see the email
  arrive; look up the live processor time of a login.
  Done (2026-12-23), Q146. The widget is made, `TURNSTILE_SECRET_KEY` is on the live Worker beside the
  owner's three secrets (`npx wrangler secret list` names all five), and `wrangler.jsonc` holds the site
  key and the required secrets. Nothing was deployed and no email was sent. The full check took
  3.93 minutes.
  For the deployer, after the deploy:
  - Make a guest and sign up on the live site: this is the first real test of the widget on its
    hostname, of its secret and of Brevo. If the human check fails with the widget passing, the secret
    is the first suspect: `npx wrangler turnstile widget` can make a new one.
  - Look at the confirmation email: it arrives (also look in spam), and its link leads to the site
    itself and not to a tracking address of Brevo's; if it does not, turn tracking off in Brevo (3.2).
  - Open `/privacy/` on the live site: it shows a contact address in both places.
  - Look up the processor time of a login, and compare the awake time of `PlayersOnline` with the
    estimate of Q142.7.

**For later items** (fixer A): any new code that inserts into `accounts` must set `login_recorded = 1`.
It is 0 only for guests made by the old code while the logins went live, and `recordMissingLogins.ts`
gives every account with 0 a login from `accounts.token_hash` (Q133.2).

**The way back, for the deployer** (R10, 2026-12-23). `npx wrangler rollback` does not work past this
deploy: it adds Durable Object classes (tag `v2`), and Cloudflare blocks a rollback to a version from
before such a change
(https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/). It works again
between versions deployed after this one. If the live site is broken and a fix is quick, fix it
forward. Otherwise deploy the old code again, with the new classes and tables left in place:
1. On an up-to-date master: `git revert --no-commit -m 1 <merge commit>`. If a file in `docs/`
   conflicts, keep master's text.
2. `git checkout <merge commit> -- migrations`: the live database has run these files.
3. In `wrangler.jsonc`, set `migrations` to both tags as the merge commit has them (`v1` with `Room`,
   `v2` with `PasswordHasher` and `PlayersOnline`), and add `"triggers": { "crons": [] }`, which
   switches the daily cleanup off. Without `v2`, wrangler would send `v1` again.
4. Write `src/server/PasswordHasher.ts` and `src/server/PlayersOnline.ts`, each with only
   `import { DurableObject } from "cloudflare:workers";` and
   `export class PasswordHasher extends DurableObject<Env> {}` (or `PlayersOnline`), and export both
   from `src/server/worker.ts` beside `Room`. They need no binding.
5. `npm run check`, commit (`BUG FIX: Phase 11 taken back`), then `git push`. The Deploy workflow runs
   the check again and deploys. Check the live site (CF-08).

What it does to players: guests stay logged in, but for those who logged out. A registered user stays
logged in only with the login they signed up with; the others cannot log in until the new version
returns. No account is lost. To return, revert that commit, and take `wrangler.jsonc`, `worker.ts` and
the two classes from the merge commit.
Tried out on 2026-12-23 on master's code with these changes: types, lint, `knip`, the client build and
`wrangler deploy --dry-run` pass, and so do master's 94 server tests on the database with migrations
`0003` to `0008`. Not tried: the deploy itself, on Cloudflare.

### Finish

Written by the finisher.

**C1 (coordinator, from builder 1)** During the browser test the local server logged "Maximum call
stack size exceeded" 12 times in `src/server/makeDueTimeOuts.ts`, which plays overdue time-outs by
recursion. Likely cause, not confirmed: old local rooms with many time-outs piled up. Phase 10 code;
for a fixer to confirm, and to fix if a live room could reach it (a long outage or a missed alarm).

Fixed (2026-12-23), Q135: confirmed and reproduced on copies of the local rooms. Two effects of one
cause, that a room made every overdue time-out in one go. (1) The stack overflow came from the
scaled-clock server (8789): one old room with about 5,500 overdue time-outs, which failed at every try
and never moved on. (2) The 15 seconds without an answer were on the normal server (8787): 45 old
rooms with about 530 each, all on the first alarm after the start; a request took 12.7 s. Time-outs
are now made in a loop, and a room nobody is connected to makes 20 per alarm run, 5 s apart. With the
old rooms aged by 11 hours again, the browser tests `firstPage`, `humanCheck` and `firstPath` passed 3
times out of 3 at 1280x720. A live room could reach the overflow only after several days without an
alarm (a turn takes at least 75 s), the standstill after some hours in which many rooms were open;
before 13, matches everyone left stay open (known gap of phase 10). Seen once and not explained: in
one run both local servers stood still for about 9 s at the same moment, and a human check ran into
its 5-second limit; it did not come back in 6 further runs.

**C2 (coordinator, for the reviewer)** `src/server/testing/givePassword.ts` stores a one-iteration hash
for tests only; builder 3.3 said the deletion tests alone use it, but `logOut.test.ts` does too. Check
that no test of hashing or logging in relies on it and that no live code can reach it.

**C3 (coordinator)** `npm run check` took 4.84 of its 5 minutes after item 3.3 (3.7 at the end of phase
10). A helper makes it faster before item 4, without weakening any check.
Fixed (2026-12-23), Q140: from 4.9 to 3.58 minutes in the same hour. The static steps run together
(80 to 47 s); the site driver prepares each database query once and sends the ones that belong
together as one batch, and the simulator no longer builds two views to compare when the open parts of
the match already differ (harness 142 to 95 s). The harness report is the same before and after,
apart from the date and the measured time. For later items: a new step that only reads files joins
the group with ` + ` in the `check` script; one that writes files gets its own place. In the site
driver, use `queryRowsTogether` for several queries and keep values out of the query text, because
every query text stays prepared. The next saving, if needed: play the simulation while the scenarios
run (some 35 s), which loads the machine during the scenarios.

**C4 (builder 4)** Tests in `src/server/logIn.test.ts` time out when the machine is busy: 4 and 3 of its
13 tests went over Vitest's 5 seconds (5.1 to 6.2 s) in two full checks. They hash real passwords four
to seven times each and take up to 2.6 s alone. The code before item 4 (`3b3da9a`) failed the same way
in the same hour, with 1 test, so the change is not the cause. At least part of the load was a second
full check: the Stop hook starts one when a helper pauses with uncommitted work, and in a third run
the two removed each other's coverage folder. With the work committed and nothing beside it, the
check passed. Not fixed. For a fixer: fewer hashes per test, without the one-iteration hash (C2);
GitHub's machines are slower. For helpers: commit before a full check, or do not pause during it.
Seen once besides: a server test did not start because Vitest drew a network port that `fetch`
refuses ("bad port").
Fixed (2026-12-23): one account signs up for the whole file and the others take over its real password
hash; failures that only set the scene are noted straight in the database code, without a password; two
tests are split. Every assertion, the limit of 5 seconds and the real hash stay. The slowest test hashes
3 times in place of 6 and takes 1.2 s in place of 2.6; the file 10.6 s in place of 17.

**Hashing on the Free plan** (coordinator, 2026-12-23): proven on the live account with a temporary
Worker, since deleted (Q137.2). Item 7 and the deployer still try one real signup and login.

**Finisher's results** (2026-12-23). `npm run check` passed (3.91 minutes) and `npm run
harness:phase-end` passed, both at `0f8c19d`. GitHub's branch check of `0f8c19d`, run 51361407408:
`check` and the three `browser-tests` jobs (1280x720, 1920x1080, 2560x1440) all passed. The
screenshots are retaken, those of the account screens, the human check and the privacy notice new;
they hold only made-up addresses (`example.com`), and the 1280x720 pictures of the new screens show
no cut-off text or overlap. In `sign-up-in-match-human-check` and `human-check` the page is scrolled
to the human check, which stands below the form. `docs/enforcement.md` now names the check of AC-04.
No finding for a fixer. Seen locally only: with two workers, the first test of `accountScreens` at
1920x1080 twice waited on requests the local server did not answer within 5 seconds; it passed with
one worker, and GitHub passed it.

#### Review findings (phase reviewer, at `ac41355`): no blocker

C2 checked: fine (no live code reaches the one-iteration hash; tests of hashing and login use real
ones). Migrations only add; C1 and C3 correct, nothing weaker; no private data in the repository.

**R1 (should fix)** Not every account route is tested with an expired token (AC-04, Builds 1):
`log_out`, `resend_confirmation`, `change_email`, `change_username`, `change_icon`,
`delete_account`, `join_room`, `answer_start` and the room connection (`connectToRoom.ts`) have no such
test, though `docs/enforcement.md:26` claims it. The code is right today (all use `findLogin`). Fix: one
table-driven server test over every intent that needs a login, with a missing, forged and expired
token, expecting `not_logged_in`, `invalid_token` and `not_logged_in`, comparing `databaseRows()` before
and after; and the room connection (401).
Fixed (2026-12-23): `accountRoutes.test.ts` tries every intent that carries a token, with a forged and
an expired one, and without one where a login is needed (`open_site` and `sign_up` also serve
visitors); its table does not compile when a new such intent is missing. `connectToRoom.test.ts` does
the same for the room connection. Proven by letting `log_out` skip `findLogin`: its two tests failed;
the break is restored.

**R2 (should fix)** A match tab whose login has ended reconnects forever
(`src/hosts/ReconnectingSocket.ts:58-68`, `src/hosts/RemoteGameHost.ts:49-60`, `src/server/Room.ts:184-189`):
the room closes with 4001, but `onClose` passes no code and nothing reads it. The tab shows
"Reconnecting" and gets a 401 every 30 seconds, about 2,880 Worker requests a day per forgotten tab
(CF-01), each with a database read; not a listed gap. Fix: pass the close code on; at 4001 stop
retrying and read the account again, so the tab shows the logged-out lobby. A tab that missed the 4001
(asleep, offline) needs a stop too, for example `open_site` after a few failed tries.
Fixed (2026-12-23), Q147: at 4001 the tab stops, forgets the login and shows the lobby as a visitor.
From the third failed try in a row on, each failed try also sends `open_site`, and the tab stops when
the login has ended. An ordinary lost connection is retried without end, as before. Tested in
`RemoteGameHost.test.ts`, `SiteScreens.test.tsx`, `SiteStore.test.tsx` and, for both cases in a real
browser, `accountSettings.spec.ts`. A visit sends no new request; `firstPath`, which checks the 10,
passes. Fixed on the way: a tab whose login ends no longer erases a newer login that another tab of
the browser has saved. Browser tests of `accountSettings` and `firstPath`: 19 of 21 passed in the
first run over three sizes; the 2 failures, both at 2560x1440, did not come back in a run with one
worker or one with two. Their cause was not looked into further.

**R3 (should fix)** `tools/check/playerIconPictures.test.ts` (added, protected) has no line under For the
owner's approval (WF-04). Fix: add it.
Fixed (2026-12-23): the line is there.

**R4 (should fix)** A guest made between the live migration and the new code going live leaves an account
that is never deleted (AC1.16): no `logins` row and an empty `last_used_at`, so `runDailyCleanup.ts:6-9`
never finds it, and its username stays taken (`migrations/0003_logins.sql:11-12`, Q133.2). Fix: the
reviewer's one-time statement for the deployer, which gives those guests a `logins` row from
`accounts.token_hash`, or the same repair in the code. The owner's line must say what happens to them.
Fixed (2026-12-23) in the code, nothing to run by hand: `recordMissingLogins.ts` with migration
`0008_missing_logins.sql` (Q133.2), tested with guests inserted by the old code's own statement.

**R5 (note)** `LogOutPage.tsx:20-24` and `DeleteAccountPage.tsx:14-18` say the player leaves every match,
true only from 13. Fix: say so in Known gaps.
Fixed (2026-12-23) in Known gaps.

**R6 (note)** `REASON_TEXTS.ts:5` (`invalid_token`) tells a registered user logged out by a reset
elsewhere that their "guest account was not found". Fix: a text that fits both.
Fixed (2026-12-23): "You are no longer logged in. Log in, or choose a username to play."

**R7 (note)** Only `confirmEmail.test.ts:128` watches the console, while the exit criterion says the route
tests check the logs (AC-03). Fix: watch it in R1's table test and in one signup, login and reset.
Fixed (2026-12-23): `testing/watchConsole.ts` watches every console method in R1's tests and in one
signup, login, reset and failed email; a log line put in `findLogin` made them fail.

**R8 (for the owner, no fix now)** The spec itself lets people learn whether an address has an account:
AC1.7 refuses a reset with `email_not_confirmed`, and AC1.5 gives a second way, which undoes the
secrecy of AC1.3. The coordinator raises it at approval.

**R9 (for the owner, no fix now)** Password tries when deleting an account are not limited (AC1.13 names
logins only; `deleteAccount.ts:24-29`). It needs someone at a logged-in browser. Raised at approval.

**R10 (note, not confirmed)** Cloudflare may refuse `wrangler rollback` past a Durable Object class
migration, which this deploy adds (tag `v2`), while Q133.2 relies on a rollback. Fix: confirm from
Cloudflare's documentation, correct Q133.2, and write the real way back for the deployer.
Fixed (2026-12-23): confirmed, Cloudflare refuses it. Q133.2 and its approval line are corrected, "The
way back" stands before Finish, and a proposed rule covers `kit/process/release.md`, which does not
say it.

Fixer groups: A = R1, R4, R7 (server); B = R2, R3, R5, R6, R10 (browser side and documents).

#### Helper log

| Job | Minutes | Tokens | Tool calls | Result |
|---|---|---|---|---|
| Starter | 10 | 250,595 | 61 | done |
| Builder 1 | 18 | 263,817 | 39 | done |
| Builder 2.1 | 17 | 239,737 | 34 | done |
| Fixer C1, builder 2.2 | 39 | 235,458 | 53 | done |
| Builder 3.1 | 17 | 234,120 | 35 | done |
| Builder 3.2 | 23 | 249,951 | 39 | done |
| Builder 3.3 | 20 | 272,259 | 39 | done |
| Fixer C3 | 41 | 214,279 | 36 | done |
| Builder 4 | 41 | 309,647 | 54 | done |
| Fixer C4, builder 5 | 22 | 288,650 | 38 | done |
| Builder 6.1 | 28 | 286,600 | 55 | done |
| Builder 6.2 | 34 | 310,617 | 61 | done |
| Builder 6.3, 7 | 19 | 223,451 | 37 | done |
| Finisher | 32 | 150,041 | 58 | done |
| Phase reviewer | 7 | 312,346 | 37 | done |
| Fixer A (R1, R4, R7) | 9 | 137,890 | 16 | done |
| Fixer B (R2, R3, R5, R6, R10) | 20 | 209,837 | 37 | done |
| Releaser | 21 | 97,430 | 21 | done |
| Deployer (merge denied) | 1 | 94,980 | 9 | blocked |
| Deployer | 5 | 95,685 | 17 | done |

## Report

**Built.** Guest and registered accounts: signup with a confirmed address, login with a new token each time, logout, the failed-login lockout, password reset, changing the address, deleting an account and the daily cleanup; passwords hashed with PBKDF2 in their own Durable Object; the human check (Turnstile); emails through Brevo with their limits; usernames and player icons; the players online; the account screens and the privacy notice page. Migrations 0003 to 0008 (they only add) and protocol 11.

**To try.** On the live site: sign up from a guest account, confirm the address from the email (look in spam too), log out and in again, reset a forgotten password, change the username and the icon, see the players online, and delete the account.

**Not yet proven.** A password reset on the live site. Live signup, email, the human check and login were tried by the owner after the deploy; the tests use stand-ins (the hashing itself was tried once on the live account, Q137.2).

**No quick rollback after this deploy.** `wrangler rollback` cannot go back past the new Durable Object classes. A broken site is fixed forward, or the old code is deployed again as "The way back" under Progress describes (tried locally, not on Cloudflare).

**Differs from the phase file.** Nothing is left out beyond Known gaps and the four scenarios moved to phase 13 (Q132.4). Failed logins count per account, not per typed name (Q137.4), and a logged-out guest account keeps its last day of use (Q133.1).

**Decisions.** Listed under For the owner's approval (Q132 to Q147). Hard to undo: the migrations (Q132.6, Q133, Q137.3, Q138.1, Q139.1, Q141.1), the new Durable Object classes (Q132.8, Q132.9, Q142.1) and the form of stored passwords (Q137.1, Q137.2).

**Checks.** `npm run check` (3.94 minutes) and `npm run harness:phase-end` passed locally on the final code. The branch check on GitHub runs on the commit that holds this report.

**Review findings** (no blocker).
- R1 fixed: every account route and the room connection are tested with missing, forged and expired tokens.
- R2 fixed: a match tab whose login has ended stops reconnecting and shows the lobby (Q147).
- R3 fixed: the new icon picture check has its line under For the owner's approval.
- R4 fixed: guests made while the logins go live get their login and are cleaned up like any other.
- R5 fixed: Known gaps says that logging out or deleting leaves only the waiting room until 13.
- R6 fixed: the text for a lost login fits guests and registered users.
- R7 fixed: the route tests watch the console.
- R8 for the owner, not fixed: the spec lets people learn whether an address has an account (AC1.7 refuses a reset with `email_not_confirmed`, and AC1.5 gives a second way), which undoes the secrecy of AC1.3.
- R9 for the owner, not fixed: password tries when deleting an account are not limited (AC1.13 names logins only). It needs someone at a logged-in browser.
- R10 fixed: Cloudflare does refuse the rollback; Q133.2 is corrected and the way back is written.

## Deploy

2026-12-23: merge `2ac152e`, Deploy run 51382561988 succeeded, migrations `0003` to `0008` applied,
the daily cleanup scheduled, and the live page serves the new bundle. Checked live: the lobby, the
login, signup and forgotten-password screens, `/rules/`, `/privacy/` (a contact address in both
places), the empty list of players online, and no console errors. In the first minute after the
deploy a few asset requests answered 404 and one connection to the players online answered 500;
repeated a minute later, 60 asset requests and 5 connections all worked. The human check appears
with a box to tick and was not passed by automation, so nothing behind it was tried live.
