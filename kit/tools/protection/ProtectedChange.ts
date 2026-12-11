export type ProtectedChange = {
  readonly path: string;
  readonly change: "changed" | "added" | "removed";
};
