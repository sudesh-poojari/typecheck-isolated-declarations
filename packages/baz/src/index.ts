/** A second independent lower-level package for parallel build experiments. */
export interface Baz {
  readonly id: string;
  readonly score: number;
}

export const makeBaz = (id: string, score: number): Baz => ({ id, score });
