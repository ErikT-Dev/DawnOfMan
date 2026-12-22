import type { Plugin } from "vite";
import { writeRulesPageToSite } from "./writeRulesPageToSite.ts";

export function rulesPagePlugin(): Plugin {
  return {
    name: "rules-page",
    apply: "build",
    closeBundle: writeRulesPageToSite,
  };
}
