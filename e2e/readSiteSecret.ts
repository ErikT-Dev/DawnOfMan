import { readFileSync } from "node:fs";

const SITE_SECRET_LINE = /^SITE_SECRET=(?<secret>.+)$/mu;

export function readSiteSecret(): string {
  const secret = SITE_SECRET_LINE.exec(readFileSync(".dev.vars", "utf8"))?.groups?.["secret"];
  if (secret === undefined) {
    throw new Error("the local server's .dev.vars holds no SITE_SECRET");
  }
  return secret.trim();
}
