import { env } from "cloudflare:workers";

export async function recordsKept(): Promise<unknown> {
  return env.DB.prepare("SELECT count(*) AS kept FROM match_records").first("kept");
}
