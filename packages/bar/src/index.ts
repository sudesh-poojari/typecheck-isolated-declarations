import { makeFoo, type Foo } from "@example/foo";

/** A higher-level public value which depends on Foo, never the reverse. */
export interface Bar {
  readonly foo: Foo;
  readonly enabled: boolean;
}

export const makeBar = (id: string, label: string, enabled: boolean): Bar => ({
  foo: makeFoo(id, label),
  enabled
});

export const describeBar = (bar: Bar): string =>
  `${bar.foo.label} is ${bar.enabled ? "enabled" : "disabled"}`;
