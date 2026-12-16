export type AbilityView =
  | {
      readonly kind: "ability";
      readonly tech: string;
      readonly text: string;
      readonly choices: ReadonlyArray<string>;
      readonly usesLeft: number;
    }
  | {
      readonly kind: "tap";
      readonly tech: string;
      readonly text: string;
      readonly unit: "Human" | "Warrior";
    }
  | {
      readonly kind: "draw";
      readonly tech: string;
      readonly text: string;
      readonly usesLeft: number;
    }
  | {
      readonly kind: "settlement_hex";
      readonly tech: string;
      readonly text: string;
      readonly usesLeft: number;
    }
  | {
      readonly kind: "purchase";
      readonly tech: string;
      readonly text: string;
      readonly usesLeft: number;
    }
  | { readonly kind: "later_choice"; readonly tech: string; readonly text: string };
