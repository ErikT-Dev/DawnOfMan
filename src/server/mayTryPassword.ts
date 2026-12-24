import { noteLoginAttempt } from "./noteLoginAttempt";
import { passesHumanCheck } from "./passesHumanCheck";

export async function mayTryPassword(
  env: Env,
  subject: string,
  humanCheck?: string,
): Promise<boolean> {
  return (
    (await noteLoginAttempt(env.DB, { subject, hasPassedCheck: false })) ||
    ((await passesHumanCheck(env, humanCheck)) &&
      (await noteLoginAttempt(env.DB, { subject, hasPassedCheck: true })))
  );
}
