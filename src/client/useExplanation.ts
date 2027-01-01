import { useId, useState } from "react";

type Explanation = {
  readonly id: string;
  readonly isExplained: boolean;
  readonly explain: () => void;
  readonly stopExplaining: () => void;
};

export function useExplanation(): Explanation {
  const id = useId();
  const [isExplained, setIsExplained] = useState(false);
  return {
    id,
    isExplained,
    explain: () => {
      setIsExplained(true);
    },
    stopExplaining: () => {
      setIsExplained(false);
    },
  };
}
