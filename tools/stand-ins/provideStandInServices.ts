import type { TestProject } from "vitest/node";
import { startStandInServices } from "./startStandInServices.ts";

declare module "vitest" {
  interface ProvidedContext {
    readonly standInSettings: Readonly<Record<string, string>>;
  }
}

export async function setup(project: TestProject): Promise<() => Promise<void>> {
  const services = await startStandInServices();
  project.provide("standInSettings", services.settings);
  return services.close;
}
