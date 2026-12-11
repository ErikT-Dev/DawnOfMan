import * as v from "valibot";

export const LOGGED_ACTION_ROW_SCHEMA = v.object({
  actionId: v.pipe(v.string(), v.minLength(1), v.brand("ActionId")),
  action: v.string(),
});
