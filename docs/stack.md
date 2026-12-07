# Dawn of Man: technology stack

Decided 2026-12-06. Dawn of Man is an online, turn-based multiplayer strategy game for 2-4 players
on a hexagonal map: players move around the map and place buildings, one player's turn at a
time while the others wait. It uses simple 3D graphics.

## Summary

| Part | Choice |
|---|---|
| Delivery | Desktop browsers only. No mobile support and no local install. |
| Language | TypeScript everywhere: rules engine, client, server. |
| 3D map | Three.js through React Three Fiber. |
| Game UI | React (HTML) on top of the 3D canvas: menus, panels, turn controls. |
| Rules engine | Pure TypeScript engine shared by the server, the simulator and the tests. |
| Server | Cloudflare Workers + Durable Objects (one per game room, WebSocket Hibernation API). |
| Data that outlives a room | Cloudflare D1: accounts, each player's unfinished matches, match history. |
| Long matches | A match lasts many sessions; it is saved after every action and continued later. |
| 3D models | Blender, built by Python scripts and checked with rendered previews; exported as glTF (`.glb`). |
| Map terrain | Low-poly hex tile models made in Blender, one per terrain type with a few variants each; the client lays them out and adds water animation, fog of war, borders and highlights. |
| Placeholder art | Kenney CC0 low-poly packs until custom models exist. |
| Testing | Unit and scenario tests, bot simulator with invariants, leak test, Playwright e2e and screenshots. |
| Tooling | Wrangler, Vite, Vitest, Playwright, ESLint and the other checks listed there, GitHub Actions; see "Tooling". |
| Cost target | $0/month on the Cloudflare Free plan. |

## Delivery

- Played only in a desktop browser, through a link.
- No mobile support and no local install will be implemented.
- Every player is on the newest client after a refresh.

## Client

- **Three.js + React Three Fiber** draws the map, units and buildings, the camera (pan, zoom,
  rotate) and picking (clicking a tile, unit or building).
- **React with HTML/CSS** draws all other UI on top of the canvas, so buttons have accessible
  names and Playwright can test them.
- The client only renders the player's view and sends intents. It never computes rule outcomes.

## Rules engine

- A pure TypeScript engine: every transition is `apply(state, action, rng)`, with no I/O, no
  clock and no randomness except what is passed in.
- `viewFor(state, player)` is the only way game state leaves the room. It applies fog of war:
  each player sees only the tiles, units and cities they are allowed to see.
- The same engine runs on the server, in the bot simulator and in the tests.

## Server

- **Cloudflare Workers** route requests; one **Durable Object** per game room holds the
  authoritative state, validates every intent, saves, then sends each player their view.
- WebSocket Hibernation API, so rooms cost nothing while players think.
- **D1** stores what outlives a room: accounts and match history.
- Only Free-plan features; budgets (rows written, requests, bundle size) are set before
  building.

## Long matches across sessions

A match usually lasts many hours, much longer than one sitting, so players save it and continue
later.

- **The match is always saved.** The room writes its state to Durable Object storage after every
  accepted action, so there is no separate "save" step and nothing is lost when everyone leaves,
  a browser closes or the server restarts.
- **Continuing later.** A room stays in storage while nobody is connected and costs nothing
  while idle. When players come back, they reconnect to the same room and receive their current
  view.
- **Finding your matches.** D1 keeps an index of each player's unfinished matches (room, other
  players, whose turn, last activity), so the lobby can list them with a "continue" button.
- **Cleanup.** Only finished matches, and unfinished matches inactive for longer than a
  retention period set in the spec, are deleted by the room's alarm.
- **Storage.** Saved matches count toward the 5 GB Free-plan limit; the size of a saved match is
  budgeted before building.

Open questions for the spec: what happens when a match resumes and not all players are back
(wait for everyone, or play on), and how long an inactive unfinished match is kept.

## Art pipeline

1. **Blender**, driven by Python scripts that Claude writes. Claude renders a preview image,
   checks it and adjusts. The owner can open any `.blend` file and fine-tune by hand.
2. Models are exported as **glTF (`.glb`)** and loaded by Three.js.
3. **Terrain tiles are made in Blender**: a simple but good-looking low-poly hex tile for each
   usual terrain type (such as grassland, plains, forest, hills, mountains, desert, tundra,
   marsh, coast and ocean), with details like trees, rocks, peaks and reeds, and 2-3 variants
   per type so the map does not look repetitive. The client lays the tiles out on the map and
   draws what changes during play: animated water, fog of war, borders and highlights for
   selection and movement.
4. **Kenney CC0 packs** are used as placeholders, so the game is playable before custom art
   exists.

## Testing

- Unit and scenario tests on the rules engine.
- A bot simulator that plays seeded random games and checks invariants after every action.
- A leak test: no message to a player contains anything hidden from them by fog of war.
- Playwright e2e tests with 2-4 browsers in one room; screenshots of the 3D map.

## Tooling

The tools used to build, check and deploy the game:

| Tool | Used for |
|---|---|
| Wrangler | Running the Worker and rooms locally, deploying to Cloudflare, D1 migrations, secrets. Configuration in `wrangler.jsonc`. |
| Vite | Building and serving the client. |
| Valibot | Checking every message that arrives at the server against a schema. |
| Vitest (with the Cloudflare Workers test pool) | Unit, scenario and server tests. |
| Playwright (with axe) | Browser tests with 2-4 players, screenshots, accessibility checks. |
| ESLint, Prettier, dependency-cruiser, knip, jscpd | Code rules, formatting, import direction, unused code, duplication. |
| size-limit, secretlint | Client download budget; no secrets in the repo. |
| GitHub Actions | Running the full check on every push and deploying from master. |
| Blender (command line) | Running the model scripts and rendering previews; exporting glTF. |
| glTF Validator | Checking every exported model before it is used. |

## Not chosen, and why

| Option | Reason |
|---|---|
| Godot | Large web download; GDScript client next to a TypeScript server; UI drawn in a canvas that tests cannot read. Reconsider only if the game moves to rich 3D built by hand in an editor. |
| Unity, Unreal, Bevy | Too heavy for simple 3D, weak in the browser, or immature UI; none of them shares code with a TypeScript server and React UI. |
| Babylon.js | An equally good engine; Three.js was chosen for its larger ecosystem and React Three Fiber. |
| Self-hosted game server (Colyseus, Nakama) | Costs a server; Cloudflare Durable Objects fit turn-based play on the Free plan. |
