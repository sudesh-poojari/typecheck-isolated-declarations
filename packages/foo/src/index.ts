/** A stable public value owned by the lower-level package. */
export interface Foo {
  readonly id: string;
  readonly label: string;
}

export const FOO_KIND: "foo" = "foo";

export const makeFoo = (id: string, label: string): Foo => ({ id, label });
