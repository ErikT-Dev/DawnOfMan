import { useState } from "react";

type HeldState<Value> = {
  readonly stateVersion: number;
  readonly value: Value;
};

export function useStateUntilNextVersion<Value>(
  atFirst: Value,
  stateVersion: number,
): readonly [Value, (value: Value) => void] {
  const [held, setHeld] = useState<HeldState<Value>>({ stateVersion, value: atFirst });
  return [
    held.stateVersion === stateVersion ? held.value : atFirst,
    (value) => {
      setHeld({ stateVersion, value });
    },
  ];
}
