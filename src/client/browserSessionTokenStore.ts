import * as v from "valibot";
import { SESSION_TOKEN_ENTRY } from "../shared/SESSION_TOKEN_ENTRY";
import type { SessionTokenStore } from "./SessionTokenStore";

const SESSION_TOKEN_KEY = "dawn-of-man.session-token";

export function browserSessionTokenStore(storage: Storage): SessionTokenStore {
  return {
    read: () => {
      const token = v.safeParse(SESSION_TOKEN_ENTRY, storage.getItem(SESSION_TOKEN_KEY));
      return token.success ? token.output : null;
    },
    save: (token) => {
      storage.setItem(SESSION_TOKEN_KEY, token);
    },
    forget: () => {
      storage.removeItem(SESSION_TOKEN_KEY);
    },
  };
}
