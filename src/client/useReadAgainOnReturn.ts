import { useEffect } from "react";
import type { AccountSteps } from "./AccountSteps";

export function useReadAgainOnReturn(steps: AccountSteps, isWaiting: boolean): void {
  useEffect(() => {
    if (!isWaiting) {
      return undefined;
    }
    function readAgain(): void {
      if (document.visibilityState === "visible") {
        void steps.readAccountAgain();
      }
    }
    document.addEventListener("visibilitychange", readAgain);
    return () => {
      document.removeEventListener("visibilitychange", readAgain);
    };
  }, [steps, isWaiting]);
}
