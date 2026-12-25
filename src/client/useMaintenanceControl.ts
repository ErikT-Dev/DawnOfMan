import { useState } from "react";
import type { MaintenanceAnswer } from "../hosts/MaintenanceAnswer";
import type { MaintenanceFailure } from "../hosts/MaintenanceFailure";
import type { MaintenanceState } from "../shared/MaintenanceState";
import type { MaintenanceControl } from "./MaintenanceControl";
import type { MaintenanceRequests } from "./MaintenanceRequests";
import { switchMaintenanceOn } from "./switchMaintenanceOn";

export function useMaintenanceControl(
  { ask, takePass }: MaintenanceRequests,
  secret: string,
): MaintenanceControl {
  const [state, setState] = useState<MaintenanceState | null>(null);
  const [failure, setFailure] = useState<MaintenanceFailure | null>(null);
  const [isSending, setIsSending] = useState(false);
  const [hasPass, setHasPass] = useState(false);

  async function send(request: () => Promise<MaintenanceFailure | null>): Promise<void> {
    setIsSending(true);
    setFailure(null);
    const failed = await request();
    setFailure(failed);
    if (failed === "wrong_secret") {
      setState(null);
    }
    setIsSending(false);
  }

  async function sendForState(request: () => Promise<MaintenanceAnswer>): Promise<void> {
    await send(async () => {
      const answer = await request();
      if (!answer.ok) {
        return answer.error;
      }
      setState(answer.value);
      return null;
    });
  }

  return {
    state,
    failure,
    isSending,
    hasPass,
    showState: async () => sendForState(async () => ask(secret, null)),
    switchOn: async () =>
      sendForState(async () =>
        switchMaintenanceOn(async () => ask(secret, { isUnderMaintenance: true }), setState),
      ),
    switchOff: async () => sendForState(async () => ask(secret, { isUnderMaintenance: false })),
    takePass: async () =>
      send(async () => {
        const failed = await takePass(secret);
        setHasPass(failed === null);
        return failed;
      }),
  };
}
