import type { Declaration, Node } from "typescript";

export type ClientSources = {
  readonly files: ReadonlyArray<Node>;
  readonly declarationsOf: (name: string, usedIn: Node) => ReadonlyArray<Declaration>;
  readonly valuesOf: (component: string, property: string) => ReadonlyArray<Node>;
};
