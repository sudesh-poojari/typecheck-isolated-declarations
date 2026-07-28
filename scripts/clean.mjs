import { rm } from "node:fs/promises";

await Promise.all([
  rm(new URL("../packages/foo/dist", import.meta.url), { force: true, recursive: true }),
  rm(new URL("../packages/bar/dist", import.meta.url), { force: true, recursive: true }),
  rm(new URL("../packages/baz/dist", import.meta.url), { force: true, recursive: true }),
  rm(new URL("../packages/qux/dist", import.meta.url), { force: true, recursive: true }),
  rm(new URL("../examples/dist", import.meta.url), { force: true, recursive: true })
]);
