import { accountNamed } from "./accountNamed.ts";
import { postSiteIntent } from "./postSiteIntent.ts";
import type { SiteContext } from "./SiteContext.ts";
import type { SiteReply } from "./SiteReply.ts";

export async function postAs(
  context: SiteContext,
  name: string,
  type: string,
  fields: Readonly<Record<string, unknown>> = {},
): Promise<SiteReply> {
  const { token } = accountNamed(context, name);
  return postSiteIntent(context.server, type, token === null ? fields : { ...fields, token });
}
