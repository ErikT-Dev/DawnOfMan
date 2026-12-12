import { exports } from "cloudflare:workers";

type SiteAnswer = {
  readonly status: number;
  readonly reply: unknown;
};

export async function sendSiteIntent(intent: unknown): Promise<SiteAnswer> {
  const body = typeof intent === "string" ? intent : JSON.stringify(intent);
  const response = await exports.default.fetch("https://dawn-of-man.test/api/site", {
    method: "POST",
    body,
  });
  const reply: unknown = await response.json();
  return { status: response.status, reply };
}
