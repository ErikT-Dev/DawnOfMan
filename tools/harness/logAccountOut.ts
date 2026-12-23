import { accountNamed } from "./accountNamed.ts";
import { describeSiteReply } from "./describeSiteReply.ts";
import { forgetConnection } from "./forgetConnection.ts";
import { keepAccount } from "./keepAccount.ts";
import { postAs } from "./postAs.ts";
import type { SiteContext } from "./SiteContext.ts";

export async function logAccountOut(
  context: SiteContext,
  name: string,
  type: "log_out" | "delete_account",
  fields: Readonly<Record<string, unknown>> = {},
): Promise<string> {
  const reply = await postAs(context, name, type, fields);
  if (reply.type === "logged_out") {
    const account = accountNamed(context, name);
    if (account.connection !== null) {
      await forgetConnection(context, account, account.connection);
    }
    keepAccount(context, { ...accountNamed(context, name), token: null });
  }
  return describeSiteReply(reply);
}
