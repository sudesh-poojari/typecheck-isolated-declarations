import { makeQux } from "@example/qux";

const qux = makeQux("demo", 7, true);

// Intentional error: `visible` is a boolean, not a string.
const visibleLabel: string = qux.visible;

console.log(visibleLabel);
