import { MAINTENANCE_PASS_PATH } from "../../src/shared/MAINTENANCE_PASS_PATH.ts";
import { accountNamed } from "./accountNamed.ts";
import { keepAccount } from "./keepAccount.ts";
import { SITE_ORIGIN } from "./SITE_ORIGIN.ts";
import { SITE_SECRET } from "./SITE_SECRET.ts";
import type { SiteContext } from "./SiteContext.ts";

export async function askForMaintenancePass(context: SiteContext, name: string): Promise<void> {
  const { headers } = await context.server.fetch(`${SITE_ORIGIN}${MAINTENANCE_PASS_PATH}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${SITE_SECRET}` },
  });
  const [cookie] = (headers.get("Set-Cookie") ?? "").split(";");
  if (cookie === undefined || cookie === "") {
    throw new Error("the site gave no pass for its secret");
  }
  keepAccount(context, { ...accountNamed(context, name), cookie });
}
