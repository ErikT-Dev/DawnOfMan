import { mkdirSync } from "node:fs";
import { createTestHarness, type TestHarness } from "wrangler";
import type { StandInServices } from "../stand-ins/StandInServices.ts";
import { startStandInServices } from "../stand-ins/startStandInServices.ts";
import { queryRows } from "./queryRows.ts";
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
  for (const table of await siteTableNames(server)) {
    await queryRows(server, `DELETE FROM ${table}`);
  }
  return server;
}

async function close(): Promise<void> {
  const stopping = running;
  running = null;
  await stopping?.server.close();
  await stopping?.standIns.close();
}

export const SITE_SERVER = { startFresh, close };
