import { createExecutionContext, waitOnExecutionContext } from "cloudflare:test";
import { env } from "cloudflare:workers";
import worker from "../worker";

type SiteAnswer = {
  readonly status: number;
  readonly reply: unknown;
};

export async function sendSiteIntent(intent: unknown): Promise<SiteAnswer> {
  const body = typeof intent === "string" ? intent : JSON.stringify(intent);
  const context = createExecutionContext();
  const response = await worker.fetch(
    new Request("https://dawn-of-man.test/api/site", { method: "POST", body }),
    env,
    context,
  );
  const reply: unknown = await response.json();
  await waitOnExecutionContext(context);
  return { status: response.status, reply };
}
