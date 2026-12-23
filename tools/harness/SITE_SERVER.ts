import { mkdirSync } from "node:fs";
import { createTestHarness, type TestHarness } from "wrangler";
import type { StandInEmail } from "../stand-ins/StandInEmail.ts";
import type { StandInServices } from "../stand-ins/StandInServices.ts";
import { startStandInServices } from "../stand-ins/startStandInServices.ts";
import { queryRowsTogether } from "./queryRowsTogether.ts";
import { SITE_TABS } from "./SITE_TABS.ts";
import { siteTableNames } from "./siteTableNames.ts";

const SITE_SECRET = "site-secret-of-the-site-driver";

type Running = { readonly server: TestHarness; readonly standIns: StandInServices };

let running: Running | null = null;

async function startedServer(): Promise<TestHarness> {
  if (running !== null) {
    return running.server;
  }
  mkdirSync("dist/client", { recursive: true });
  const standIns = await startStandInServices();
  const server = createTestHarness({
    workers: [
      {
        configPath: "./wrangler.jsonc",
        vars: standIns.settings,
        secrets: { SITE_SECRET },
      },
    ],
  });
  await server.listen();
  await server.getWorker().applyD1Migrations("DB");
  running = { server, standIns };
  return server;
}

async function startFresh(): Promise<TestHarness> {
  const server = await startedServer();
  await SITE_TABS.closeAll();
  const tables = await siteTableNames(server);
  await queryRowsTogether(
    server,
    tables.map((table) => ({ query: `DELETE FROM ${table}`, values: [] })),
  );
  takeEmails();
  return server;
}

function takeEmails(): ReadonlyArray<StandInEmail> {
  return running?.standIns.takeEmails() ?? [];
}

async function close(): Promise<void> {
  const stopping = running;
  running = null;
  await stopping?.server.close();
  await stopping?.standIns.close();
}

export const SITE_SERVER = { startFresh, takeEmails, close };
