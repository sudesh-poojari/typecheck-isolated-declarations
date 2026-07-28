import { makeBaz, type Baz } from "@example/baz";

/** A higher-level value in the second independent reference chain. */
export interface Qux {
  readonly baz: Baz;
  readonly visible: boolean;
}

export const makeQux = (id: string, score: number, visible: boolean): Qux => ({
  baz: makeBaz(id, score),
  visible
});
