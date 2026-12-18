import type { PlentyChoice } from "../shared/PlentyChoice";
import type { Resource } from "../shared/Resource";

export type ForageOptions = {
  readonly makeRoom: Resource | null;
  readonly plentyChoice: PlentyChoice;
};
